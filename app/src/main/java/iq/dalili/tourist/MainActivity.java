package iq.dalili.tourist;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import java.util.Locale;

/**
 * MainActivity hosting the Arabic RTL Dalili Al-Siyahi experience with
 * native GPS location, SQLite persistence, external map navigation intents,
 * emergency phone dialer, sharing, and backup file import support.
 */
public class MainActivity extends Activity {

    private static final int REQ_LOCATION = 1001;
    private static final int REQ_FILE_CHOOSER = 1002;

    private WebView webView;
    private StorageHelper storage;
    private LocationManager locationManager;
    private LocationListener activeLocationListener;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private ValueCallback<Uri[]> filePathCallback;
    private boolean waitingForLocationAfterPerm = false;
    private Runnable locationTimeoutRunnable;

    @SuppressLint({"SetJavaScriptEnabled", "JavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        storage = new StorageHelper(this);
        locationManager = (LocationManager) getSystemService(Context.LOCATION_SERVICE);

        // Configure status & navigation bar colors
        Window window = getWindow();
        window.setStatusBarColor(Color.parseColor("#0a524c"));
        window.setNavigationBarColor(Color.parseColor("#ffffff"));

        // Container that applies system bar insets gracefully on Android 15 (edge-to-edge)
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#0a524c"));
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            root.setOnApplyWindowInsetsListener((v, insets) -> {
                android.graphics.Insets bars = insets.getInsets(WindowInsets.Type.systemBars());
                v.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return WindowInsets.CONSUMED;
            });
        }

        webView = new WebView(this);
        WebSettings ws = webView.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setDatabaseEnabled(true);
        ws.setGeolocationEnabled(true);
        ws.setAllowFileAccess(true);
        ws.setAllowContentAccess(true);
        ws.setAllowFileAccessFromFileURLs(true);
        ws.setAllowUniversalAccessFromFileURLs(true);
        ws.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        ws.setCacheMode(WebSettings.LOAD_DEFAULT);
        ws.setMediaPlaybackRequiresUserGesture(false);
        ws.setUserAgentString("DaliliAlSiyahiAndroid/1.0 (https://dalili.iq) " + ws.getUserAgentString());

        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        webView.addJavascriptInterface(new AndroidBridge(), "AndroidBridge");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                String scheme = uri.getScheme() != null ? uri.getScheme().toLowerCase(Locale.ROOT) : "";
                if (scheme.equals("tel") || scheme.equals("geo") || scheme.equals("mailto")) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, uri));
                    } catch (Exception ignored) {
                    }
                    return true;
                }
                if (scheme.equals("http") || scheme.equals("https")) {
                    String host = uri.getHost() != null ? uri.getHost() : "";
                    if (host.contains("google.com") || host.contains("waze.com") || host.contains("maps.")) {
                        try {
                            startActivity(new Intent(Intent.ACTION_VIEW, uri));
                            return true;
                        } catch (Exception ignored) {
                        }
                    }
                }
                return false;
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                if (hasLocationPermission()) {
                    callback.invoke(origin, true, false);
                } else {
                    requestPermissions(new String[]{
                            Manifest.permission.ACCESS_FINE_LOCATION,
                            Manifest.permission.ACCESS_COARSE_LOCATION
                    }, REQ_LOCATION);
                    callback.invoke(origin, false, false);
                }
            }

            @Override
            public boolean onShowFileChooser(WebView webView, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (filePathCallback != null) {
                    filePathCallback.onReceiveValue(null);
                }
                filePathCallback = callback;
                try {
                    Intent intent = params.createIntent();
                    startActivityForResult(intent, REQ_FILE_CHOOSER);
                } catch (Exception e) {
                    filePathCallback = null;
                    return false;
                }
                return true;
            }
        });

        root.addView(webView, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT
        ));
        setContentView(root);

        webView.loadUrl("file:///android_asset/index.html");
    }

    private boolean hasLocationPermission() {
        return checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
                || checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED;
    }

    private void fetchNativeLocation() {
        if (!hasLocationPermission()) {
            waitingForLocationAfterPerm = true;
            requestPermissions(new String[]{
                    Manifest.permission.ACCESS_FINE_LOCATION,
                    Manifest.permission.ACCESS_COARSE_LOCATION
            }, REQ_LOCATION);
            return;
        }
        try {
            boolean gpsOn = locationManager.isProviderEnabled(LocationManager.GPS_PROVIDER);
            boolean netOn = locationManager.isProviderEnabled(LocationManager.NETWORK_PROVIDER);
            if (!gpsOn && !netOn) {
                deliverLocationError("خدمة الموقع (GPS) مغلقة. الرجاء تفعيلها من إعدادات الهاتف.");
                return;
            }

            // First check best recent last known location
            Location bestLast = null;
            for (String provider : new String[]{LocationManager.GPS_PROVIDER, LocationManager.NETWORK_PROVIDER}) {
                try {
                    Location l = locationManager.getLastKnownLocation(provider);
                    if (l != null && (bestLast == null || l.getTime() > bestLast.getTime())) {
                        bestLast = l;
                    }
                } catch (SecurityException ignored) {
                }
            }
            if (bestLast != null && (System.currentTimeMillis() - bestLast.getTime()) < 120_000) {
                deliverLocationSuccess(bestLast);
                return;
            }

            stopActiveLocationListener();
            activeLocationListener = new LocationListener() {
                @Override
                public void onLocationChanged(Location location) {
                    stopActiveLocationListener();
                    deliverLocationSuccess(location);
                }

                @Override
                public void onStatusChanged(String provider, int status, Bundle extras) {}

                @Override
                public void onProviderEnabled(String provider) {}

                @Override
                public void onProviderDisabled(String provider) {}
            };

            if (gpsOn) {
                locationManager.requestLocationUpdates(LocationManager.GPS_PROVIDER, 500, 1, activeLocationListener, Looper.getMainLooper());
            }
            if (netOn) {
                locationManager.requestLocationUpdates(LocationManager.NETWORK_PROVIDER, 500, 1, activeLocationListener, Looper.getMainLooper());
            }

            final Location fallback = bestLast;
            locationTimeoutRunnable = () -> {
                stopActiveLocationListener();
                if (fallback != null) {
                    deliverLocationSuccess(fallback);
                } else {
                    deliverLocationError("تعذر التقاط إشارة GPS حالياً. حاول في مكان مفتوح.");
                }
            };
            mainHandler.postDelayed(locationTimeoutRunnable, 9500);
        } catch (SecurityException e) {
            deliverLocationError("لم يتم منح صلاحية الوصول إلى الموقع.");
        } catch (Exception e) {
            deliverLocationError("حدث خطأ أثناء قراءة GPS.");
        }
    }

    private void stopActiveLocationListener() {
        if (locationTimeoutRunnable != null) {
            mainHandler.removeCallbacks(locationTimeoutRunnable);
            locationTimeoutRunnable = null;
        }
        if (activeLocationListener != null && locationManager != null) {
            try {
                locationManager.removeUpdates(activeLocationListener);
            } catch (Exception ignored) {
            }
            activeLocationListener = null;
        }
    }

    private void deliverLocationSuccess(Location loc) {
        final String js = String.format(Locale.US,
                "if(window.onNativeLocation){window.onNativeLocation(%f,%f,%f,null);}",
                loc.getLatitude(), loc.getLongitude(), loc.hasAccuracy() ? loc.getAccuracy() : 15f);
        mainHandler.post(() -> webView.evaluateJavascript(js, null));
    }

    private void deliverLocationError(String msg) {
        String safe = msg.replace("'", "\\'").replace("\n", " ");
        final String js = "if(window.onNativeLocation){window.onNativeLocation(null,null,0,'" + safe + "');}";
        mainHandler.post(() -> webView.evaluateJavascript(js, null));
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_LOCATION && waitingForLocationAfterPerm) {
            waitingForLocationAfterPerm = false;
            if (hasLocationPermission()) {
                fetchNativeLocation();
            } else {
                deliverLocationError("تم رفض صلاحية الموقع — فعّلها لقياس المسافة عبر GPS.");
            }
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_FILE_CHOOSER && filePathCallback != null) {
            Uri[] results = null;
            if (resultCode == RESULT_OK && data != null) {
                Uri u = data.getData();
                if (u != null) results = new Uri[]{u};
            }
            filePathCallback.onReceiveValue(results);
            filePathCallback = null;
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null) {
            webView.evaluateJavascript("window.handleAndroidBack ? window.handleAndroidBack() : false", value -> {
                if (!"true".equals(value)) {
                    MainActivity.super.onBackPressed();
                }
            });
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        stopActiveLocationListener();
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }

    public class AndroidBridge {
        @JavascriptInterface
        public String loadStore() {
            return storage.loadStore();
        }

        @JavascriptInterface
        public void saveStore(String json) {
            storage.saveStore(json);
        }

        @JavascriptInterface
        public void requestLocation() {
            mainHandler.post(MainActivity.this::fetchNativeLocation);
        }

        @JavascriptInterface
        public void dial(String phoneNumber) {
            mainHandler.post(() -> {
                try {
                    Intent i = new Intent(Intent.ACTION_DIAL, Uri.parse("tel:" + phoneNumber));
                    startActivity(i);
                } catch (Exception ignored) {
                }
            });
        }

        @JavascriptInterface
        public void openNavigation(double lat, double lng, String label) {
            mainHandler.post(() -> {
                try {
                    String encoded = Uri.encode(label != null ? label : "الوجهة");
                    Uri geoUri = Uri.parse(String.format(Locale.US, "geo:%f,%f?q=%f,%f(%s)", lat, lng, lat, lng, encoded));
                    Intent mapIntent = new Intent(Intent.ACTION_VIEW, geoUri);
                    Intent chooser = Intent.createChooser(mapIntent, "اختر تطبيق الخرائط للانتقال إلى " + (label != null ? label : "الموقع"));
                    startActivity(chooser);
                } catch (Exception e) {
                    try {
                        Uri webUri = Uri.parse(String.format(Locale.US, "https://www.google.com/maps/dir/?api=1&destination=%f,%f", lat, lng));
                        startActivity(new Intent(Intent.ACTION_VIEW, webUri));
                    } catch (Exception ignored) {
                    }
                }
            });
        }

        @JavascriptInterface
        public void shareText(String title, String text) {
            mainHandler.post(() -> {
                try {
                    Intent sendIntent = new Intent(Intent.ACTION_SEND);
                    sendIntent.setType("text/plain");
                    sendIntent.putExtra(Intent.EXTRA_SUBJECT, title);
                    sendIntent.putExtra(Intent.EXTRA_TEXT, text);
                    startActivity(Intent.createChooser(sendIntent, "مشاركة عبر"));
                } catch (Exception ignored) {
                }
            });
        }
    }
}
