#!/usr/bin/env bash
set -euo pipefail

SDK="${ANDROID_HOME:-/opt/android-sdk}"
BT="$SDK/build-tools/35.0.0"
PLATFORM="$SDK/platforms/android-35/android.jar"
PROJ="$(cd "$(dirname "$0")" && pwd)"
BUILD="$PROJ/manual_build"
OUT_DIR="$PROJ/app/build/outputs/apk/release"

rm -rf "$BUILD"
mkdir -p "$BUILD/res_compiled" "$BUILD/gen" "$BUILD/classes" "$BUILD/dex" "$OUT_DIR"

"$BT/aapt2" compile --dir "$PROJ/app/src/main/res" -o "$BUILD/res_compiled/res.zip"
"$BT/aapt2" link \
  -I "$PLATFORM" \
  --manifest "$PROJ/app/src/main/AndroidManifest.xml" \
  --java "$BUILD/gen" \
  -A "$PROJ/app/src/main/assets" \
  --min-sdk-version 24 \
  --target-sdk-version 35 \
  --version-code 1 \
  --version-name "1.0.0" \
  --auto-add-overlay \
  -o "$BUILD/unsigned.apk" \
  "$BUILD/res_compiled/res.zip"

javac -encoding UTF-8 --release 11 \
  -classpath "$PLATFORM" \
  -d "$BUILD/classes" \
  "$BUILD/gen/iq/dalili/tourist/R.java" \
  "$PROJ/app/src/main/java/iq/dalili/tourist/StorageHelper.java" \
  "$PROJ/app/src/main/java/iq/dalili/tourist/MainActivity.java"

"$BT/d8" --lib "$PLATFORM" --min-api 24 --output "$BUILD/dex" $(find "$BUILD/classes" -name "*.class")
cp "$BUILD/unsigned.apk" "$BUILD/with_dex.apk"
zip -j -q "$BUILD/with_dex.apk" "$BUILD/dex/classes.dex"
"$BT/zipalign" -f -p 4 "$BUILD/with_dex.apk" "$BUILD/aligned.apk"

KS="$PROJ/dalili-release.keystore"
if [ ! -f "$KS" ]; then
  keytool -genkeypair -keystore "$KS" -storepass dalili2026 -keypass dalili2026 \
    -alias dalili -keyalg RSA -keysize 2048 -validity 10000 \
    -dname "CN=Dalili Al-Siyahi, OU=Tourism, O=Dalili IQ, L=Baghdad, C=IQ"
fi

APK_OUT="$OUT_DIR/dalili-alsiyahi-v1.0.0.apk"
"$BT/apksigner" sign \
  --ks "$KS" --ks-pass pass:dalili2026 --key-pass pass:dalili2026 \
  --ks-key-alias dalili \
  --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true \
  --out "$APK_OUT" \
  "$BUILD/aligned.apk"

"$BT/apksigner" verify "$APK_OUT"
rm -rf "$BUILD"
echo "APK ready at: $APK_OUT"
