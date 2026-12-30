// دليلي السياحي - المحرك الرئيسي للتطبيق
(function () {
  'use strict';

  // ===== تجميع قاعدة البيانات المدمجة =====
  const CATEGORIES = window.DALILI_CATEGORIES || [];
  const CONTINENTS = window.DALILI_CONTINENTS || [];
  const ALL_COUNTRIES = [
    window.DALILI_IRAQ,
    ...(window.DALILI_MIDDLE_EAST || []),
    ...(window.DALILI_ASIA || []),
    ...(window.DALILI_WORLD || [])
  ].filter(Boolean);

  const CAT_MAP = {};
  CATEGORIES.forEach(c => { CAT_MAP[c.id] = c; });

  // ===== جسر الأندرويد المحلي + التخزين الدائم =====
  const hasNative = () => typeof window.AndroidBridge !== 'undefined' && window.AndroidBridge !== null;

  const STORAGE_KEY = 'dalili_user_store_v1';
  const defaultStore = () => ({
    customPlaces: [],    // [{ id, countryId, provinceId, name, cat, lat, lng, desc, address, phone, openHours, tips, rating, isCustom:true }]
    editedPlaces: {},    // { [placeId]: { name, cat, lat, lng, desc, address, phone, openHours, tips, rating } }
    deletedPlaceIds: [], // [placeId]
    favorites: [],       // [placeId]
    weatherCache: {},    // { "lat,lng": { ts, data } }
    theme: 'light'
  });

  function loadStore() {
    let raw = null;
    try {
      if (hasNative() && typeof window.AndroidBridge.loadStore === 'function') {
        raw = window.AndroidBridge.loadStore();
      }
    } catch (e) { console.warn('native loadStore failed', e); }
    if (!raw) {
      try { raw = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    }
    try {
      if (raw) {
        const parsed = JSON.parse(raw);
        return Object.assign(defaultStore(), parsed);
      }
    } catch (e) {}
    return defaultStore();
  }

  let STORE = loadStore();

  function saveStore() {
    const json = JSON.stringify(STORE);
    try { localStorage.setItem(STORAGE_KEY, json); } catch (e) {}
    try {
      if (hasNative() && typeof window.AndroidBridge.saveStore === 'function') {
        window.AndroidBridge.saveStore(json);
      }
    } catch (e) { console.warn('native saveStore failed', e); }
  }

  function applyTheme(t) {
    STORE.theme = t;
    document.documentElement.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light');
    const btn = document.getElementById('btnTheme');
    if (btn) btn.textContent = t === 'dark' ? '☀️' : '🌙';
  }
  applyTheme(STORE.theme || 'light');

  // ===== مساعدات البيانات =====
  function getCountry(id) {
    return ALL_COUNTRIES.find(c => c.id === id);
  }
  function getProvince(countryId, provinceId) {
    const c = getCountry(countryId);
    if (!c) return null;
    return c.provinces.find(p => p.id === provinceId) || null;
  }
  function getCountriesByContinent(continentId) {
    const list = ALL_COUNTRIES.filter(c => (c.continents || []).includes(continentId));
    return list.sort((a, b) => (a.order || 999) - (b.order || 999));
  }
  function getProvincePlaces(countryId, provinceId) {
    const prov = getProvince(countryId, provinceId);
    const builtIn = (prov && prov.places ? prov.places : [])
      .filter(p => !STORE.deletedPlaceIds.includes(p.id))
      .map(p => {
        const override = STORE.editedPlaces[p.id];
        return Object.assign({}, p, override || {}, { countryId, provinceId, isCustom: false, isEdited: !!override });
      });
    const custom = STORE.customPlaces
      .filter(p => p.countryId === countryId && p.provinceId === provinceId)
      .map(p => Object.assign({}, p, { isCustom: true }));
    return [...custom, ...builtIn];
  }
  function getAllPlaces() {
    const arr = [];
    ALL_COUNTRIES.forEach(c => {
      c.provinces.forEach(p => {
        getProvincePlaces(c.id, p.id).forEach(pl => arr.push(pl));
      });
    });
    return arr;
  }
  function findPlaceById(placeId) {
    const c = STORE.customPlaces.find(p => p.id === placeId);
    if (c) return Object.assign({}, c, { isCustom: true });
    for (const country of ALL_COUNTRIES) {
      for (const prov of country.provinces) {
        const found = (prov.places || []).find(p => p.id === placeId);
        if (found && !STORE.deletedPlaceIds.includes(found.id)) {
          const override = STORE.editedPlaces[found.id];
          return Object.assign({}, found, override || {}, { countryId: country.id, provinceId: prov.id, isCustom: false, isEdited: !!override });
        }
      }
    }
    return null;
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // ===== تنبيه Toast =====
  let toastTimer = null;
  function toast(msg, ms = 2600) {
    const root = document.getElementById('toastRoot');
    root.innerHTML = `<div class="toast">${escapeHtml(msg)}</div>`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { root.innerHTML = ''; }, ms);
  }

  // ===== GPS + حساب المسافة (Haversine) =====
  let lastUserLocation = null;
  let pendingLocCallbacks = [];

  window.onNativeLocation = function (lat, lng, accuracy, errorMsg) {
    const cbs = pendingLocCallbacks.slice();
    pendingLocCallbacks = [];
    if (errorMsg || lat == null || lng == null) {
      cbs.forEach(cb => cb(null, errorMsg || 'تعذر تحديد موقعك عبر GPS'));
      return;
    }
    lastUserLocation = { lat: Number(lat), lng: Number(lng), accuracy: Number(accuracy || 0), ts: Date.now() };
    cbs.forEach(cb => cb(lastUserLocation, null));
  };

  function getUserLocation(cb, forceFresh = false) {
    if (!forceFresh && lastUserLocation && (Date.now() - lastUserLocation.ts < 60000)) {
      cb(lastUserLocation, null);
      return;
    }
    if (hasNative() && typeof window.AndroidBridge.requestLocation === 'function') {
      pendingLocCallbacks.push(cb);
      try {
        window.AndroidBridge.requestLocation();
        setTimeout(() => {
          const idx = pendingLocCallbacks.indexOf(cb);
          if (idx >= 0) {
            pendingLocCallbacks.splice(idx, 1);
            cb(lastUserLocation || null, lastUserLocation ? null : 'انتهت مهلة GPS — تأكد من تفعيل خدمة الموقع (Location) في الهاتف');
          }
        }, 12000);
        return;
      } catch (e) {
        pendingLocCallbacks = pendingLocCallbacks.filter(x => x !== cb);
      }
    }
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          lastUserLocation = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            accuracy: pos.coords.accuracy || 0,
            ts: Date.now()
          };
          cb(lastUserLocation, null);
        },
        err => {
          cb(null, 'تعذر الوصول للموقع. تأكد من منح صلاحية GPS وتفعيل الموقع.');
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
      );
    } else {
      cb(null, 'جهازك لا يدعم خدمة تحديد الموقع GPS.');
    }
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function calcBearingAr(lat1, lng1, lat2, lng2) {
    const f1 = lat1 * Math.PI / 180, f2 = lat2 * Math.PI / 180;
    const dl = (lng2 - lng1) * Math.PI / 180;
    const y = Math.sin(dl) * Math.cos(f2);
    const x = Math.cos(f1) * Math.sin(f2) - Math.sin(f1) * Math.cos(f2) * Math.cos(dl);
    const deg = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
    const dirs = ['الشمال', 'الشمال الشرقي', 'الشرق', 'الجنوب الشرقي', 'الجنوب', 'الجنوب الغربي', 'الغرب', 'الشمال الغربي'];
    return { deg: Math.round(deg), label: dirs[Math.round(deg / 45) % 8] };
  }

  function formatDistance(km) {
    if (km < 1) return `${Math.round(km * 1000)} متر`;
    if (km < 10) return `${km.toFixed(2)} كم`;
    return `${km.toFixed(1)} كم`;
  }

  function estimateDriveTime(km) {
    // مسافة الطريق الفعلية عادة أكبر من الخط المستقيم ~25%
    const roadKm = km * 1.25;
    const speed = roadKm < 25 ? 40 : 80;
    const mins = Math.max(1, Math.round((roadKm / speed) * 60));
    if (mins < 60) return `${mins} دقيقة تقريباً بالسيارة`;
    const h = Math.floor(mins / 60), m = mins % 60;
    return `${h} ساعة${m ? ' و ' + m + ' دقيقة' : ''} تقريباً بالسيارة`;
  }

  // ===== دوال الهاتف والخرائط والمشاركة =====
  function dialNumber(num) {
    if (hasNative() && typeof window.AndroidBridge.dial === 'function') {
      window.AndroidBridge.dial(String(num));
    } else {
      window.location.href = 'tel:' + encodeURIComponent(num);
    }
  }

  function openExternalNavigation(lat, lng, label) {
    if (hasNative() && typeof window.AndroidBridge.openNavigation === 'function') {
      window.AndroidBridge.openNavigation(Number(lat), Number(lng), String(label || 'الوجهة'));
    } else {
      window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank');
    }
  }

  function shareText(title, text) {
    if (hasNative() && typeof window.AndroidBridge.shareText === 'function') {
      window.AndroidBridge.shareText(title, text);
    } else if (navigator.share) {
      navigator.share({ title, text }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => toast('تم نسخ معلومات المكان ✅'));
    }
  }

  // ===== الطقس المباشر (Open-Meteo مجاني بدون مفتاح) =====
  function weatherCodeInfo(code) {
    const map = {
      0: { icon: '☀️', text: 'صافي ومشمس' },
      1: { icon: '🌤️', text: 'غالباً صافي' },
      2: { icon: '⛅', text: 'غائم جزئياً' },
      3: { icon: '☁️', text: 'غائم كلياً' },
      45: { icon: '🌫️', text: 'ضباب' },
      48: { icon: '🌫️', text: 'ضباب متجمد' },
      51: { icon: '🌦️', text: 'رذاذ خفيف' },
      53: { icon: '🌦️', text: 'رذاذ متوسط' },
      55: { icon: '🌧️', text: 'رذاذ كثيف' },
      61: { icon: '🌧️', text: 'مطر خفيف' },
      63: { icon: '🌧️', text: 'مطر متوسط' },
      65: { icon: '⛈️', text: 'مطر غزير' },
      71: { icon: '🌨️', text: 'ثلوج خفيفة' },
      73: { icon: '🌨️', text: 'ثلوج متوسطة' },
      75: { icon: '❄️', text: 'ثلوج كثيفة' },
      80: { icon: '🌦️', text: 'زخات مطر خفيفة' },
      81: { icon: '🌧️', text: 'زخات مطر' },
      82: { icon: '⛈️', text: 'زخات مطر غزيرة' },
      95: { icon: '⛈️', text: 'عاصفة رعدية' },
      96: { icon: '⛈️', text: 'عاصفة رعدية مع برد' },
      99: { icon: '⛈️', text: 'عاصفة رعدية قوية' }
    };
    return map[code] || { icon: '🌤️', text: 'معتدل' };
  }

  function windDirAr(deg) {
    const dirs = ['شمالية', 'شمالية شرقية', 'شرقية', 'جنوبية شرقية', 'جنوبية', 'جنوبية غربية', 'غربية', 'شمالية غربية'];
    return dirs[Math.round(((deg || 0) % 360) / 45) % 8];
  }

  function weatherAdvice(c) {
    if (c.temperature_2m >= 42) return '🔥 حرارة شديدة: تجنب الخروج وقت الظهيرة وأكثر من شرب الماء.';
    if (c.temperature_2m >= 34) return '☀️ طقس حار: يُفضل زيارة الأماكن الخارجية مساءً.';
    if (c.temperature_2m <= 5) return '🧥 طقس بارد جداً: ارتدِ ملابس شتوية دافئة.';
    if (c.relative_humidity_2m >= 75) return '💧 رطوبة مرتفعة: خذ معك ماء بارداً وملابس خفيفة.';
    if (c.precipitation > 0 || (c.weather_code >= 51 && c.weather_code <= 82)) return '☔ احتمالية أمطار: اصطحب مظلة وقيادة حذرة.';
    if (c.wind_speed_10m >= 35) return '💨 رياح نشطة: انتبه عند زيارة المناطق المفتوحة والجبلية.';
    return '✨ طقس لطيف ومثالي للتنزه والرحلات السياحية!';
  }

  async function fetchWeather(lat, lng) {
    const key = `${lat.toFixed(2)},${lng.toFixed(2)}`;
    const cached = STORE.weatherCache[key];
    if (cached && (Date.now() - cached.ts < 20 * 60 * 1000)) {
      return cached.data;
    }
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,surface_pressure,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max&timezone=auto&forecast_days=7`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      STORE.weatherCache[key] = { ts: Date.now(), data };
      saveStore();
      return data;
    } catch (e) {
      // Fallback to wttr.in free JSON API if Open-Meteo is rate-limited
      const res2 = await fetch(`https://wttr.in/${lat.toFixed(3)},${lng.toFixed(3)}?format=j1`);
      if (!res2.ok) throw new Error('WTTR HTTP ' + res2.status);
      const w = await res2.json();
      const cc = (w.current_condition && w.current_condition[0]) || {};
      const days = w.weather || [];
      const mapWttrCode = (code) => {
        const c = Number(code || 113);
        if (c === 113) return 0;
        if (c === 116) return 2;
        if (c === 119 || c === 122) return 3;
        if (c === 143 || c === 248) return 45;
        if (c >= 293 && c <= 314) return 61;
        if (c >= 323 && c <= 371) return 71;
        if (c >= 386) return 95;
        return 1;
      };
      const normalized = {
        current: {
          temperature_2m: Number(cc.temp_C || 0),
          relative_humidity_2m: Number(cc.humidity || 0),
          apparent_temperature: Number(cc.FeelsLikeC || cc.temp_C || 0),
          precipitation: Number(cc.precipMM || 0),
          weather_code: mapWttrCode(cc.weatherCode),
          cloud_cover: Number(cc.cloudcover || 0),
          surface_pressure: Number(cc.pressure || 1013),
          wind_speed_10m: Number(cc.windspeedKmph || 0),
          wind_direction_10m: Number(cc.winddirDegree || 0)
        },
        daily: {
          time: days.map(d => d.date),
          weather_code: days.map(d => mapWttrCode((d.hourly && d.hourly[4] && d.hourly[4].weatherCode) || 113)),
          temperature_2m_max: days.map(d => Number(d.maxtempC || 0)),
          temperature_2m_min: days.map(d => Number(d.mintempC || 0)),
          precipitation_probability_max: days.map(d => Math.max(...(d.hourly || []).map(h => Number(h.chanceofrain || 0)), 0)),
          uv_index_max: days.map(d => Number(d.uvIndex || 0))
        }
      };
      STORE.weatherCache[key] = { ts: Date.now(), data: normalized };
      saveStore();
      return normalized;
    }
  }

  function renderWeatherHtml(data, label) {
    const c = data.current;
    const d = data.daily;
    const info = weatherCodeInfo(c.weather_code);
    const dayNames = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const fcHtml = (d && d.time ? d.time : []).map((t, i) => {
      const dt = new Date(t + 'T12:00:00');
      const di = weatherCodeInfo(d.weather_code[i]);
      const name = i === 0 ? 'اليوم' : i === 1 ? 'غداً' : dayNames[dt.getDay()];
      return `<div class="fc-day">
        <div style="font-weight:700">${name}</div>
        <div style="font-size:1.3rem;margin:2px 0">${di.icon}</div>
        <div style="font-weight:800">${Math.round(d.temperature_2m_max[i])}°</div>
        <div style="opacity:0.78;font-size:0.7rem">${Math.round(d.temperature_2m_min[i])}°</div>
        ${d.precipitation_probability_max && d.precipitation_probability_max[i] > 0 ? `<div style="font-size:0.65rem;color:#bae6fd">💧${d.precipitation_probability_max[i]}%</div>` : ''}
      </div>`;
    }).join('');
    const uv = d && d.uv_index_max ? d.uv_index_max[0] : '—';
    return `<div class="weather-card">
      <div class="weather-top">
        <div>
          <div style="font-size:0.8rem;opacity:0.9;margin-bottom:2px">📍 الطقس المباشر — ${escapeHtml(label)}</div>
          <div class="weather-temp">${Math.round(c.temperature_2m)}°C</div>
          <div class="weather-desc">${info.text} • يُشعر بـ ${Math.round(c.apparent_temperature)}°</div>
        </div>
        <div class="weather-icon-big">${info.icon}</div>
      </div>
      <div class="weather-metrics">
        <div class="wm-box"><span>💧 الرطوبة</span><strong>${Math.round(c.relative_humidity_2m)}%</strong></div>
        <div class="wm-box"><span>💨 الرياح</span><strong>${Math.round(c.wind_speed_10m)} كم/س</strong></div>
        <div class="wm-box"><span>🧭 اتجاه</span><strong>${windDirAr(c.wind_direction_10m)}</strong></div>
        <div class="wm-box"><span>📊 الضغط</span><strong>${Math.round(c.surface_pressure)} hPa</strong></div>
        <div class="wm-box"><span>☁️ الغيوم</span><strong>${Math.round(c.cloud_cover)}%</strong></div>
        <div class="wm-box"><span>🌧️ الأمطار</span><strong>${c.precipitation} مم</strong></div>
        <div class="wm-box"><span>☀️ UV</span><strong>${uv}</strong></div>
        <div class="wm-box"><span>🌡️ العظمى/الصغرى</span><strong>${d ? Math.round(d.temperature_2m_max[0]) + '/' + Math.round(d.temperature_2m_min[0]) : '—'}°</strong></div>
      </div>
      <div style="margin-top:10px;background:rgba(0,0,0,0.18);border-radius:11px;padding:8px 11px;font-size:0.78rem;font-weight:700">${weatherAdvice(c)}</div>
      <div class="forecast-row">${fcHtml}</div>
    </div>`;
  }

  function loadWeatherInto(elId, lat, lng, label) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.innerHTML = `<div class="info-panel" style="text-align:center;padding:20px"><span class="loading-spinner dark"></span><div style="margin-top:6px;font-size:0.84rem;color:var(--text-muted)">جارٍ جلب بيانات الطقس المباشر...</div></div>`;
    fetchWeather(lat, lng)
      .then(data => {
        const target = document.getElementById(elId);
        if (target) target.innerHTML = renderWeatherHtml(data, label);
      })
      .catch(() => {
        const target = document.getElementById(elId);
        if (target) target.innerHTML = `<div class="info-panel" style="text-align:center">تعذر جلب الطقس حالياً. تأكد من الاتصال بالإنترنت ثم حاول مجدداً.<br><button class="btn soft sm" style="margin-top:8px" onclick="window._retryWeather('${elId}',${lat},${lng},'${escapeHtml(label)}')">🔄 إعادة المحاولة</button></div>`;
      });
  }
  window._retryWeather = loadWeatherInto;

  // ===== التوجيه والتنقل =====
  let navStack = [];
  let currentRoute = { name: 'home' };
  let activeLeafletMap = null;
  let pickerLeafletMap = null;
  let currentMapCenter = { lat: 33.3152, lng: 44.3661, countryId: 'iraq', provinceId: 'baghdad' };

  function destroyMainMap() {
    if (activeLeafletMap) {
      try { activeLeafletMap.remove(); } catch (e) {}
      activeLeafletMap = null;
    }
  }
  function destroyPickerMap() {
    if (pickerLeafletMap) {
      try { pickerLeafletMap.remove(); } catch (e) {}
      pickerLeafletMap = null;
    }
  }

  function setHeader(title, sub, showBack) {
    document.getElementById('topTitle').textContent = title;
    document.getElementById('topSub').textContent = sub || '';
    document.getElementById('btnBack').style.display = showBack ? 'inline-flex' : 'none';
  }

  function setBottomActive(nav) {
    document.querySelectorAll('#bottomNav .nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.nav === nav);
    });
  }

  function navigate(route, pushHistory = true) {
    if (pushHistory && currentRoute) {
      navStack.push(currentRoute);
      if (navStack.length > 30) navStack.shift();
    }
    currentRoute = route;
    destroyMainMap();
    renderRoute();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function goBack() {
    if (document.getElementById('modalRoot').innerHTML.trim() !== '') {
      closeModal();
      return true;
    }
    if (navStack.length > 0) {
      currentRoute = navStack.pop();
      destroyMainMap();
      renderRoute();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return true;
    }
    if (currentRoute.name !== 'home') {
      currentRoute = { name: 'home' };
      destroyMainMap();
      renderRoute();
      return true;
    }
    return false;
  }

  window.handleAndroidBack = function () {
    return goBack();
  };

  function renderRoute() {
    const main = document.getElementById('appMain');
    switch (currentRoute.name) {
      case 'home':
        setHeader('دليلي السياحي', 'العراق، الشرق الأوسط وكل قارات العالم', false);
        setBottomActive('home');
        renderHome(main);
        break;
      case 'continent':
        setBottomActive('home');
        renderContinent(main, currentRoute.continentId);
        break;
      case 'country':
        setBottomActive('home');
        renderCountry(main, currentRoute.countryId);
        break;
      case 'province':
        setBottomActive('home');
        renderProvince(main, currentRoute.countryId, currentRoute.provinceId, currentRoute.tab || 'places', currentRoute.cat || 'all');
        break;
      case 'map':
        setHeader('الخريطة والبحث المجاور', 'اضغط على الخريطة لإضافة مكان أو البحث عن الأماكن المجاورة', true);
        setBottomActive('map');
        renderMapView(main, currentRoute);
        break;
      case 'emergency':
        setHeader('أرقام الطوارئ', 'اتصال سريع ومباشر لجميع الدول والمحافظات', true);
        setBottomActive('emergency');
        renderEmergencyDirectory(main);
        break;
      case 'favorites':
        setHeader('المفضلة والأماكن المضافة', 'الأماكن التي حفظتها أو أضفتها من الخريطة', true);
        setBottomActive('favorites');
        renderFavorites(main, currentRoute.tab || 'fav');
        break;
      default:
        renderHome(main);
    }
  }

  // ===== الشاشة الرئيسية =====
  function renderHome(main) {
    const totalPlaces = getAllPlaces().length;
    const totalCountries = ALL_COUNTRIES.length;
    const customCount = STORE.customPlaces.length;

    const continentCards = CONTINENTS.map((ct, idx) => {
      const count = getCountriesByContinent(ct.id).length;
      const featured = idx === 0 ? 'featured' : '';
      return `<button class="continent-card ${featured}" style="background:${ct.gradient}" onclick="window._navContinent('${ct.id}')">
        <span class="cc-badge">${count} دولة</span>
        <span class="cc-icon">${ct.icon}</span>
        <div>
          <h4>${ct.name}</h4>
          <p>${ct.desc}</p>
        </div>
      </button>`;
    }).join('');

    main.innerHTML = `<div class="view">
      <section class="hero">
        <div class="hero-kicker">🧭 دليلك الذكي حول العالم</div>
        <h2>أهلاً بك في دليلي السياحي</h2>
        <p>${totalCountries} دولة • ${totalPlaces}+ مكان سياحي وترفيهي • طقس مباشر • قياس المسافة عبر GPS • إضافة أماكن من الخريطة</p>
        <div class="search-box">
          <span class="search-ic">🔍</span>
          <input id="homeSearch" type="search" placeholder="ابحث عن دولة، محافظة، مول، مطعم..." />
        </div>
      </section>

      <div id="homeSearchResults"></div>

      <div class="quick-grid">
        <button class="quick-card" onclick="window._navCountry('iraq')">
          <span class="qc-ic">🇮🇶</span>
          <span class="qc-lb">العراق</span>
        </button>
        <button class="quick-card" onclick="window._navProvince('iraq','baghdad')">
          <span class="qc-ic">🏛️</span>
          <span class="qc-lb">بغداد</span>
        </button>
        <button class="quick-card" onclick="window._navCountry('iran')">
          <span class="qc-ic">🇮🇷</span>
          <span class="qc-lb">إيران</span>
        </button>
        <button class="quick-card" onclick="window._navMap(33.3152,44.3661,'iraq','baghdad',true)">
          <span class="qc-ic">📍</span>
          <span class="qc-lb">بحث مجاور</span>
        </button>
      </div>

      <div class="sec-head">
        <h3>🌍 القارات والمناطق</h3>
        <span class="sec-link" style="color:var(--text-muted)">${customCount > 0 ? `أضفت ${customCount} مكان` : 'مرتب من العراق أولاً'}</span>
      </div>
      <div class="continent-grid">${continentCards}</div>

      <div class="sec-head">
        <h3>⚡ أبرز الوجهات السريعة</h3>
      </div>
      <div class="card-list">
        ${['iraq', 'iran', 'turkey', 'uae', 'saudi', 'malaysia'].map(cid => {
          const c = getCountry(cid);
          if (!c) return '';
          return `<div class="item-card clickable" onclick="window._navCountry('${c.id}')">
            <div class="item-flag">${c.flag}</div>
            <div class="item-body">
              <div class="item-title-row">
                <h4 class="item-title">${c.name}</h4>
                <span class="badge teal">${c.provinces.length} ${c.id === 'iraq' ? 'محافظة' : 'مدن/محافظات'}</span>
              </div>
              <p class="item-desc">${c.desc}</p>
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>`;

    document.getElementById('homeSearch').addEventListener('input', e => {
      handleGlobalSearch(e.target.value.trim());
    });
  }

  function handleGlobalSearch(q) {
    const box = document.getElementById('homeSearchResults');
    if (!q) { box.innerHTML = ''; return; }
    const ql = q.toLowerCase();
    const matchCountries = ALL_COUNTRIES.filter(c =>
      c.name.includes(q) || (c.englishName || '').toLowerCase().includes(ql) || c.capital.includes(q)
    ).slice(0, 5);
    const matchProvs = [];
    ALL_COUNTRIES.forEach(c => {
      c.provinces.forEach(p => {
        if (p.name.includes(q)) matchProvs.push({ c, p });
      });
    });
    const matchPlaces = getAllPlaces().filter(pl =>
      pl.name.includes(q) || (pl.desc || '').includes(q) || (pl.address || '').includes(q)
    ).slice(0, 10);

    if (!matchCountries.length && !matchProvs.length && !matchPlaces.length) {
      box.innerHTML = `<div class="empty-state" style="margin-bottom:14px"><span class="es-ic">🔎</span>لا توجد نتائج محلية لـ "${escapeHtml(q)}".<br><button class="btn primary sm" style="margin-top:8px" onclick="window._navMapSearch('${escapeHtml(q)}')">ابحث عنه على الخريطة العالمية</button></div>`;
      return;
    }

    let html = `<div class="info-panel" style="border-color:var(--primary)">
      <h4>🔎 نتائج البحث عن "${escapeHtml(q)}"</h4>
      <div class="card-list">`;
    matchCountries.forEach(c => {
      html += `<div class="item-card clickable" onclick="window._navCountry('${c.id}')">
        <div class="item-flag">${c.flag}</div>
        <div class="item-body"><h4 class="item-title">${c.name}</h4><span class="badge teal">دولة • العاصمة: ${c.capital}</span></div>
      </div>`;
    });
    matchProvs.slice(0, 6).forEach(({ c, p }) => {
      html += `<div class="item-card clickable" onclick="window._navProvince('${c.id}','${p.id}')">
        <div class="item-flag">${c.flag}</div>
        <div class="item-body"><h4 class="item-title">${p.name}</h4><span class="badge gold">محافظة/مدينة في ${c.name}</span></div>
      </div>`;
    });
    matchPlaces.forEach(pl => {
      const cat = CAT_MAP[pl.cat] || { icon: '📍', name: 'مكان', color: '#0f766e' };
      const prov = getProvince(pl.countryId, pl.provinceId);
      const co = getCountry(pl.countryId);
      html += `<div class="item-card clickable" onclick="window._openPlace('${pl.id}')">
        <div class="place-cat-dot" style="background:${cat.color}">${cat.icon}</div>
        <div class="item-body">
          <h4 class="item-title">${escapeHtml(pl.name)}</h4>
          <span class="badge teal">${cat.name}</span>
          <span class="badge">${co ? co.flag + ' ' + (prov ? prov.name : co.name) : ''}</span>
        </div>
      </div>`;
    });
    html += `</div></div>`;
    box.innerHTML = html;
  }

  // ===== عرض القارة -> الدول =====
  function renderContinent(main, continentId) {
    const ct = CONTINENTS.find(x => x.id === continentId) || CONTINENTS[0];
    const countries = getCountriesByContinent(ct.id);
    setHeader(ct.name, `${countries.length} دولة — اضغط على الدولة لاستعراض محافظاتها`, true);

    main.innerHTML = `<div class="view">
      <div class="hero" style="background:${ct.gradient}">
        <div class="hero-kicker">${ct.icon} ${countries.length} دولة متاحة</div>
        <h2>${ct.name}</h2>
        <p>${ct.desc}</p>
        <div class="search-box">
          <span class="search-ic">🔍</span>
          <input id="contSearch" type="search" placeholder="ابحث عن دولة في ${ct.name}..." />
        </div>
      </div>
      <div class="card-list" id="contList">${renderCountriesList(countries)}</div>
    </div>`;

    document.getElementById('contSearch').addEventListener('input', e => {
      const q = e.target.value.trim();
      const filtered = countries.filter(c => c.name.includes(q) || c.capital.includes(q) || (c.englishName || '').toLowerCase().includes(q.toLowerCase()));
      document.getElementById('contList').innerHTML = renderCountriesList(filtered);
    });
  }

  function renderCountriesList(countries) {
    if (!countries.length) return `<div class="empty-state">لا توجد دول مطابقة لبحثك.</div>`;
    return countries.map((c, i) => {
      const totalPlaces = c.provinces.reduce((sum, p) => sum + getProvincePlaces(c.id, p.id).length, 0);
      return `<div class="item-card clickable" onclick="window._navCountry('${c.id}')">
        <div class="item-flag">${c.flag}</div>
        <div class="item-body">
          <div class="item-title-row">
            <h4 class="item-title">${i === 0 && (c.id === 'iraq') ? '⭐ ' : ''}${c.name}</h4>
            <span class="badge gold">${c.callingCode}</span>
          </div>
          <p class="item-desc">${c.desc}</p>
          <div class="badge-row">
            <span class="badge teal">🏛️ العاصمة: ${c.capital}</span>
            <span class="badge">${c.provinces.length} محافظة/مدينة</span>
            <span class="badge">${totalPlaces} مكان</span>
          </div>
        </div>
      </div>`;
    }).join('');
  }

  // ===== عرض الدولة -> المحافظات (العاصمة أولاً ثم من الجنوب إلى الشمال) =====
  function renderCountry(main, countryId) {
    const c = getCountry(countryId);
    if (!c) return renderHome(main);
    setHeader(`${c.flag} ${c.name}`, `العاصمة: ${c.capital} • ${c.provinces.length} محافظة/مدينة`, true);

    const provs = c.provinces;
    const provCards = provs.map((p, idx) => {
      const count = getProvincePlaces(c.id, p.id).length;
      return `<div class="item-card clickable" onclick="window._navProvince('${c.id}','${p.id}')">
        <div class="item-flag" style="background:${p.isCapital ? 'var(--accent-soft)' : 'var(--primary-soft)'};font-size:1.3rem">
          ${p.isCapital ? '👑' : (idx + 1)}
        </div>
        <div class="item-body">
          <div class="item-title-row">
            <h4 class="item-title">${p.name}</h4>
            <span class="order-pill">${p.orderLabel || (p.isCapital ? 'العاصمة' : 'جنوب ← شمال')}</span>
          </div>
          <p class="item-desc">${p.desc}</p>
          <div class="badge-row">
            <span class="badge teal">📍 ${count} مكان سياحي وترفيهي</span>
            <span class="badge">🌡️ طقس مباشر</span>
            <span class="badge red">🚨 طوارئ</span>
          </div>
        </div>
      </div>`;
    }).join('');

    const emgHtml = (c.emergencies || []).map(em => `
      <div class="emg-card">
        <div class="emg-ic">${em.icon}</div>
        <div class="emg-info"><strong>${em.label}</strong><span>${em.number}</span></div>
        <button class="call-btn" onclick="window._dial('${em.number}')">📞 اتصال</button>
      </div>`).join('');

    main.innerHTML = `<div class="view">
      <div class="country-hero">
        <div class="ch-top">
          <div class="ch-flag">${c.flag}</div>
          <div>
            <h2>${c.name}</h2>
            <div style="font-size:0.8rem;opacity:0.9">${c.englishName || ''} • ${c.callingCode}</div>
          </div>
        </div>
        <p>${c.desc}</p>
        <div class="kv-grid" style="margin-top:12px">
          <div class="kv-box" style="background:rgba(255,255,255,0.16);color:#fff"><span style="color:rgba(255,255,255,0.8)">🏛️ العاصمة</span><strong>${c.capital}</strong></div>
          <div class="kv-box" style="background:rgba(255,255,255,0.16);color:#fff"><span style="color:rgba(255,255,255,0.8)">🗣️ اللغة</span><strong>${c.language}</strong></div>
          <div class="kv-box" style="background:rgba(255,255,255,0.16);color:#fff"><span style="color:rgba(255,255,255,0.8)">💰 العملة</span><strong>${c.currency}</strong></div>
          <div class="kv-box" style="background:rgba(255,255,255,0.16);color:#fff"><span style="color:rgba(255,255,255,0.8)">🗓️ أفضل وقت</span><strong>${c.bestTime}</strong></div>
        </div>
      </div>

      <div class="sec-head">
        <h3>📍 المحافظات والمدن (العاصمة أولاً ثم جنوب ← شمال)</h3>
      </div>
      <div class="card-list">${provCards}</div>

      <div class="info-panel" style="margin-top:14px">
        <h4>🤝 طبيعة السكان والثقافة في ${c.name}</h4>
        <p>${c.people}</p>
      </div>

      <div id="countryWeatherBox"></div>

      <div class="info-panel">
        <h4>🚨 أرقام الطوارئ المهمة في ${c.name}</h4>
        <div class="emg-grid">${emgHtml}</div>
      </div>
    </div>`;

    loadWeatherInto('countryWeatherBox', c.lat, c.lng, c.capital);
  }

  // ===== عرض المحافظة (بغداد وغيرها) =====
  function renderProvince(main, countryId, provinceId, tab, selectedCat) {
    const c = getCountry(countryId);
    const p = getProvince(countryId, provinceId);
    if (!c || !p) return renderHome(main);
    currentMapCenter = { lat: p.lat, lng: p.lng, countryId, provinceId };

    const allPlaces = getProvincePlaces(countryId, provinceId);
    setHeader(`${c.flag} ${p.name}`, `${c.name} • ${allPlaces.length} مكان سياحي وترفيهي`, true);

    let tabBody = '';
    if (tab === 'places') {
      const catCounts = { all: allPlaces.length };
      allPlaces.forEach(pl => { catCounts[pl.cat] = (catCounts[pl.cat] || 0) + 1; });
      const chipsHtml = CATEGORIES.filter(cat => cat.id === 'all' || catCounts[cat.id] > 0 || true).map(cat => {
        const cnt = catCounts[cat.id] || 0;
        if (cat.id !== 'all' && cnt === 0) return '';
        return `<button class="chip ${selectedCat === cat.id ? 'active' : ''}" onclick="window._filterProvCat('${c.id}','${p.id}','${cat.id}')">${cat.icon} ${cat.name} (${cnt})</button>`;
      }).join('');

      const shown = selectedCat === 'all' ? allPlaces : allPlaces.filter(pl => pl.cat === selectedCat);
      const cardsHtml = shown.length ? shown.map(pl => {
        const cat = CAT_MAP[pl.cat] || { icon: '📍', name: 'مكان', color: '#0f766e' };
        const fav = STORE.favorites.includes(pl.id);
        return `<div class="item-card clickable" onclick="window._openPlace('${pl.id}')">
          <div class="place-cat-dot" style="background:${cat.color}">${cat.icon}</div>
          <div class="item-body">
            <div class="item-title-row">
              <h4 class="item-title">${escapeHtml(pl.name)}</h4>
              <span>${fav ? '❤️' : ''}</span>
            </div>
            <p class="item-desc">${escapeHtml(pl.desc || 'لا يوجد وصف بعد.')}</p>
            <div class="badge-row">
              <span class="badge teal">${cat.icon} ${cat.name}</span>
              ${pl.rating ? `<span class="badge gold">⭐ ${pl.rating}</span>` : ''}
              ${pl.isCustom ? `<span class="badge user-tag">➕ مضاف من قبلك</span>` : ''}
              ${pl.isEdited ? `<span class="badge user-tag">✏️ مُعدّل</span>` : ''}
            </div>
          </div>
        </div>`;
      }).join('') : `<div class="empty-state"><span class="es-ic">📍</span>لا توجد أماكن في هذا القسم حالياً.<br><button class="btn primary sm" style="margin-top:8px" onclick="window._openAddPlaceModal('${c.id}','${p.id}')">➕ أضف مكاناً جديداً</button></div>`;

      tabBody = `
        <div class="action-bar">
          <button class="btn primary sm" onclick="window._openAddPlaceModal('${c.id}','${p.id}')">➕ إضافة مكان</button>
          <button class="btn gold sm" onclick="window._navMap(${p.lat},${p.lng},'${c.id}','${p.id}',true)">🔎 بحث مجاور</button>
          <button class="btn outline sm" onclick="window._navMap(${p.lat},${p.lng},'${c.id}','${p.id}',false)">🗺️ الخريطة</button>
        </div>
        <div class="chips-scroll">${chipsHtml}</div>
        <div class="card-list">${cardsHtml}</div>
      `;
    } else if (tab === 'info') {
      tabBody = `
        <div class="info-panel">
          <h4>📖 عن ${p.name}</h4>
          <p>${p.desc}</p>
          <div class="kv-grid">
            <div class="kv-box"><span>🗓️ أفضل وقت للزيارة</span><strong>${p.bestTime || c.bestTime}</strong></div>
            <div class="kv-box"><span>🧭 الإحداثيات</span><strong style="direction:ltr;text-align:right">${p.lat.toFixed(4)}, ${p.lng.toFixed(4)}</strong></div>
            <div class="kv-box"><span>🏷️ الموقع</span><strong>${p.orderLabel || c.name}</strong></div>
            <div class="kv-box"><span>📍 عدد الأماكن</span><strong>${allPlaces.length} مكان</strong></div>
          </div>
        </div>
        <div class="info-panel">
          <h4>🤝 طبيعة السكان والعادات</h4>
          <p>${p.people || c.people}</p>
        </div>
        <button class="btn primary full" onclick="window._openExternalNav(${p.lat},${p.lng},'${escapeHtml(p.name)}')">🧭 افتح موقع ${p.name} في تطبيقات الخرائط</button>
      `;
    } else if (tab === 'weather') {
      tabBody = `<div id="provWeatherBox"></div>`;
    } else if (tab === 'emergency') {
      const emgs = [...(p.emergencies || []), ...(c.emergencies || [])];
      const seen = new Set();
      const unique = emgs.filter(e => {
        const k = e.label + ':' + e.number;
        if (seen.has(k)) return false;
        seen.add(k); return true;
      });
      tabBody = `<div class="info-panel">
        <h4>🚨 أرقام الطوارئ المهمة في ${p.name} (${c.name})</h4>
        <div class="emg-grid">
          ${unique.map(em => `<div class="emg-card">
            <div class="emg-ic">${em.icon}</div>
            <div class="emg-info"><strong>${em.label}</strong><span>${em.number}</span></div>
            <button class="call-btn" onclick="window._dial('${em.number}')">📞 اتصال</button>
          </div>`).join('')}
        </div>
      </div>`;
    }

    main.innerHTML = `<div class="view">
      <div class="country-hero">
        <div class="ch-top">
          <div class="ch-flag">${c.flag}</div>
          <div>
            <h2>${p.name}</h2>
            <div style="font-size:0.8rem;opacity:0.9">${c.name} • ${p.orderLabel || ''}</div>
          </div>
        </div>
        <p>${p.desc}</p>
      </div>

      <div class="tabs">
        <button class="tab-btn ${tab === 'places' ? 'active' : ''}" onclick="window._switchProvTab('${c.id}','${p.id}','places')">📍 الأماكن</button>
        <button class="tab-btn ${tab === 'info' ? 'active' : ''}" onclick="window._switchProvTab('${c.id}','${p.id}','info')">👥 السكان</button>
        <button class="tab-btn ${tab === 'weather' ? 'active' : ''}" onclick="window._switchProvTab('${c.id}','${p.id}','weather')">🌤️ الطقس</button>
        <button class="tab-btn ${tab === 'emergency' ? 'active' : ''}" onclick="window._switchProvTab('${c.id}','${p.id}','emergency')">🚨 الطوارئ</button>
      </div>

      ${tabBody}
    </div>`;

    if (tab === 'weather') {
      loadWeatherInto('provWeatherBox', p.lat, p.lng, p.name);
    }
  }

  // ===== تفاصيل المكان + قيس المسافة GPS + الطقس + اللوكيشن + تعديل/حذف =====
  function openPlaceModal(placeId) {
    const pl = findPlaceById(placeId);
    if (!pl) return toast('المكان غير موجود');
    const c = getCountry(pl.countryId);
    const p = getProvince(pl.countryId, pl.provinceId);
    const cat = CAT_MAP[pl.cat] || { icon: '📍', name: 'مكان', color: '#0f766e' };
    const isFav = STORE.favorites.includes(pl.id);

    const root = document.getElementById('modalRoot');
    root.innerHTML = `<div class="modal-backdrop" id="placeBackdrop" onclick="if(event.target.id==='placeBackdrop') window._closeModal()">
      <div class="modal-sheet">
        <div class="sheet-handle"></div>
        <div class="modal-header">
          <div style="display:flex;gap:11px;align-items:center;min-width:0">
            <div class="place-cat-dot" style="background:${cat.color};width:50px;height:50px;font-size:1.55rem">${cat.icon}</div>
            <div style="min-width:0">
              <h3>${escapeHtml(pl.name)}</h3>
              <div class="badge-row" style="margin-top:4px">
                <span class="badge teal">${cat.name}</span>
                ${pl.rating ? `<span class="badge gold">⭐ ${pl.rating}</span>` : ''}
                <span class="badge">${c ? c.flag : ''} ${p ? p.name : ''}</span>
              </div>
            </div>
          </div>
          <button class="icon-btn" onclick="window._closeModal()">✕</button>
        </div>

        <p style="font-size:0.9rem;margin:8px 0 12px">${escapeHtml(pl.desc || 'لا يوجد وصف مفصل لهذا المكان.')}</p>

        <div class="kv-grid" style="margin-bottom:12px">
          <div class="kv-box"><span>📌 العنوان</span><strong>${escapeHtml(pl.address || (p ? p.name : 'غير محدد'))}</strong></div>
          <div class="kv-box"><span>⏰ أوقات العمل</span><strong>${escapeHtml(pl.openHours || 'غير محدد')}</strong></div>
          <div class="kv-box"><span>🧭 الإحداثيات</span><strong style="direction:ltr;text-align:right">${Number(pl.lat).toFixed(5)}, ${Number(pl.lng).toFixed(5)}</strong></div>
          <div class="kv-box"><span>📞 الهاتف</span><strong>${pl.phone ? `<a href="javascript:window._dial('${escapeHtml(pl.phone)}')" style="color:var(--primary)">${escapeHtml(pl.phone)}</a>` : 'غير متوفر'}</strong></div>
        </div>

        ${pl.tips ? `<div style="background:var(--accent-soft);border-radius:12px;padding:9px 12px;font-size:0.82rem;margin-bottom:12px"><strong>💡 نصيحة الزيارة:</strong> ${escapeHtml(pl.tips)}</div>` : ''}

        <!-- زر قيس المسافة عبر GPS -->
        <button class="btn primary full" id="btnMeasureDist" onclick="window._measureDistance(${pl.lat},${pl.lng},'${escapeHtml(pl.name)}')">
          📏 قيس المسافة من موقعي الحالي (GPS)
        </button>
        <div id="distOutput"></div>

        <!-- فتح في تطبيقات اللوكيشن -->
        <div class="action-bar" style="margin-top:10px;grid-template-columns:1fr 1fr">
          <button class="btn gold" onclick="window._openExternalNav(${pl.lat},${pl.lng},'${escapeHtml(pl.name)}')">🧭 اذهب للموقع (خرائط الجهاز)</button>
          <button class="btn soft" onclick="window._showPlaceWeather(${pl.lat},${pl.lng},'${escapeHtml(pl.name)}')">🌤️ الطقس هنا</button>
        </div>
        <div id="placeWeatherBox"></div>

        <div class="action-bar" style="margin-top:10px;grid-template-columns:repeat(4,1fr)">
          <button class="btn outline sm" onclick="window._toggleFav('${pl.id}')">${isFav ? '❤️ محفوظ' : '🤍 مفضلة'}</button>
          <button class="btn outline sm" onclick="window._openEditPlaceModal('${pl.id}')">✏️ تعديل</button>
          <button class="btn outline sm" onclick="window._sharePlace('${pl.id}')">📤 مشاركة</button>
          <button class="btn danger sm" onclick="window._deletePlace('${pl.id}')">🗑️ حذف</button>
        </div>
      </div>
    </div>`;
  }

  window._measureDistance = function (lat, lng, name) {
    const out = document.getElementById('distOutput');
    const btn = document.getElementById('btnMeasureDist');
    if (btn) btn.innerHTML = `<span class="loading-spinner"></span> جارٍ قراءة GPS وحساب المسافة...`;
    getUserLocation((loc, err) => {
      if (btn) btn.innerHTML = `🔄 إعادة قياس المسافة عبر GPS`;
      if (err || !loc) {
        out.innerHTML = `<div class="dist-result" style="border-color:var(--danger);background:var(--danger-soft)">
          <div style="font-weight:800;color:var(--danger)">⚠️ ${escapeHtml(err || 'تعذر الحصول على موقعك')}</div>
          <div style="font-size:0.78rem;margin-top:4px;color:var(--text-muted)">تأكد من تشغيل GPS والموافقة على إذن الموقع للتطبيق.</div>
        </div>`;
        return;
      }
      const km = haversineKm(loc.lat, loc.lng, lat, lng);
      const bearing = calcBearingAr(loc.lat, loc.lng, lat, lng);
      out.innerHTML = `<div class="dist-result">
        <div style="font-size:0.78rem;font-weight:700;color:var(--text-muted)">المسافة المباشرة إلى ${escapeHtml(name)}</div>
        <div class="dist-big">${formatDistance(km)}</div>
        <div class="dist-meta">🧭 باتجاه ${bearing.label} (${bearing.deg}°) • 🚗 ${estimateDriveTime(km)}</div>
        <div style="font-size:0.72rem;color:var(--text-muted);margin-top:4px">دقة GPS: ±${Math.round(loc.accuracy || 10)} متر • موقعك: ${loc.lat.toFixed(4)}, ${loc.lng.toFixed(4)}</div>
      </div>`;
    }, true);
  };

  window._showPlaceWeather = function (lat, lng, name) {
    loadWeatherInto('placeWeatherBox', lat, lng, name);
  };

  window._toggleFav = function (id) {
    const idx = STORE.favorites.indexOf(id);
    if (idx >= 0) {
      STORE.favorites.splice(idx, 1);
      toast('تمت الإزالة من المفضلة');
    } else {
      STORE.favorites.push(id);
      toast('تم الحفظ في المفضلة ❤️');
    }
    saveStore();
    openPlaceModal(id);
  };

  window._sharePlace = function (id) {
    const pl = findPlaceById(id);
    if (!pl) return;
    const text = `📍 ${pl.name}\n${pl.desc || ''}\n🧭 الموقع: https://maps.google.com/?q=${pl.lat},${pl.lng}\n(مشاركة من تطبيق دليلي السياحي)`;
    shareText(pl.name, text);
  };

  window._deletePlace = function (id) {
    if (!confirm('هل أنت متأكد من حذف هذا المكان من التطبيق؟')) return;
    const cIdx = STORE.customPlaces.findIndex(p => p.id === id);
    if (cIdx >= 0) {
      STORE.customPlaces.splice(cIdx, 1);
    } else {
      if (!STORE.deletedPlaceIds.includes(id)) STORE.deletedPlaceIds.push(id);
      delete STORE.editedPlaces[id];
    }
    STORE.favorites = STORE.favorites.filter(f => f !== id);
    saveStore();
    closeModal();
    toast('تم حذف المكان بنجاح 🗑️');
    renderRoute();
  };

  // ===== شاشة الخريطة التفاعلية + البحث عن الأماكن المجاورة + الإضافة من الخريطة =====
  function renderMapView(main, opts) {
    const lat = opts.lat || currentMapCenter.lat || 33.3152;
    const lng = opts.lng || currentMapCenter.lng || 44.3661;
    const countryId = opts.countryId || currentMapCenter.countryId || 'iraq';
    const provinceId = opts.provinceId || currentMapCenter.provinceId || 'baghdad';

    const countryOpts = ALL_COUNTRIES.map(c => `<option value="${c.id}" ${c.id === countryId ? 'selected' : ''}>${c.flag} ${c.name}</option>`).join('');
    const provs = (getCountry(countryId) || getCountry('iraq')).provinces;
    const provOpts = provs.map(p => `<option value="${p.id}" ${p.id === provinceId ? 'selected' : ''}>${p.name}</option>`).join('');
    const nearbyCats = [
      { id: 'all', name: 'الكل (سياحة وترفيه)' },
      { id: 'restaurants', name: '🍽️ مطاعم' },
      { id: 'cafes', name: '☕ مقاهي' },
      { id: 'parks', name: '🌳 متنزهات وحدائق' },
      { id: 'shrines', name: '🕌 جوامع ومراقد' },
      { id: 'hotels', name: '🏨 فنادق' },
      { id: 'malls', name: '🛍️ مولات وتسوق' },
      { id: 'markets', name: '🧺 أسواق' },
      { id: 'landmarks', name: '🏛️ معالم سياحية' }
    ];

    main.innerHTML = `<div class="view">
      <div class="search-box" style="margin-bottom:9px">
        <span class="search-ic">🔎</span>
        <input id="mapSearchInput" type="search" placeholder="ابحث عن مكان أو شارع أو معلم على الخريطة..." value="${escapeHtml(opts.initialQuery || '')}" />
        <button class="btn primary sm" id="btnMapTextSearch">بحث</button>
      </div>

      <div class="map-controls-bar" style="display:grid;grid-template-columns:1fr 1fr auto;gap:7px">
        <select id="mapCountrySel" style="min-width:0">${countryOpts}</select>
        <select id="mapProvSel" style="min-width:0">${provOpts}</select>
        <button class="btn soft sm" id="btnMapMyLoc" style="white-space:nowrap">📡 موقعي</button>
      </div>

      <div class="map-shell">
        <div class="map-hint">اضغط على أي نقطة لإضافة مكان 📌</div>
        <div id="mapCanvas"></div>
      </div>

      <div class="action-bar" style="margin-top:10px;grid-template-columns:1fr 1fr">
        <button class="btn primary" id="btnSearchNearby">🔎 بحث عن أماكن مجاورة هنا</button>
        <button class="btn gold" id="btnAddAtPin">➕ إضافة مكان عند الدبوس</button>
      </div>

      <div class="map-controls-bar" style="margin-top:4px">
        <select id="nearbyCatSel" style="flex:1">${nearbyCats.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}</select>
        <select id="nearbyRadiusSel">
          <option value="1500">1.5 كم</option>
          <option value="3000" selected>3 كم</option>
          <option value="5000">5 كم</option>
          <option value="10000">10 كم</option>
        </select>
        <select id="mapLayerSel">
          <option value="osm">خريطة شوارع</option>
          <option value="sat">قمر صناعي</option>
          <option value="topo">تضاريس</option>
        </select>
      </div>

      <div id="nearbyResultsBox"></div>
    </div>`;

    setTimeout(() => {
      initMainMap(lat, lng, countryId, provinceId, opts.initialQuery, opts.autoNearby);
    }, 60);
  }

  function initMainMap(lat, lng, countryId, provinceId, initialQuery, autoNearby) {
    if (typeof L === 'undefined') {
      document.getElementById('mapCanvas').innerHTML = `<div style="padding:30px;text-align:center">تعذر تحميل مكتبة الخرائط.</div>`;
      return;
    }
    const map = L.map('mapCanvas', { zoomControl: true }).setView([lat, lng], 12);
    activeLeafletMap = map;

    const layers = {
      osm: L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }),
      sat: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: '© Esri' }),
      topo: L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', { maxZoom: 17, attribution: '© OpenTopoMap' })
    };
    layers.osm.addTo(map);
    let currentLayer = layers.osm;

    let pinCoords = { lat, lng };
    function createPinIcon() {
      return L.divIcon({
        html: `<div style="width:34px;height:42px;filter:drop-shadow(0 3px 6px rgba(0,0,0,0.4))"><svg viewBox="0 0 34 42" xmlns="http://www.w3.org/2000/svg"><path d="M17 0C7.6 0 0 7.6 0 17c0 12.2 17 25 17 25s17-12.8 17-25C34 7.6 26.4 0 17 0z" fill="#dc2626" stroke="#fff" stroke-width="2.5"/><circle cx="17" cy="16" r="6.5" fill="#fff"/></svg></div>`,
        className: '',
        iconSize: [34, 42],
        iconAnchor: [17, 42],
        popupAnchor: [0, -38]
      });
    }
    const pinMarker = L.marker([lat, lng], { draggable: true, icon: createPinIcon() }).addTo(map)
      .bindPopup('اسحبني أو اضغط في أي مكان ثم اختر "إضافة مكان عند الدبوس"');

    const placesGroup = L.layerGroup().addTo(map);
    const nearbyGroup = L.layerGroup().addTo(map);

    function drawProvinceMarkers(cid, pid) {
      placesGroup.clearLayers();
      getProvincePlaces(cid, pid).forEach(pl => {
        const cat = CAT_MAP[pl.cat] || { icon: '📍', name: 'مكان', color: '#0f766e' };
        const icon = L.divIcon({
          html: `<div style="background:${cat.color};color:#fff;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:15px;border:2px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,0.3)">${cat.icon}</div>`,
          className: '', iconSize: [30, 30], iconAnchor: [15, 15]
        });
        L.marker([pl.lat, pl.lng], { icon }).addTo(placesGroup)
          .bindPopup(`<strong>${escapeHtml(pl.name)}</strong><br>${cat.name}<br><button style="margin-top:5px;padding:4px 10px;border-radius:8px;background:#0f766e;color:#fff;border:none;font-weight:700" onclick="window._openPlace('${pl.id}')">فتح التفاصيل</button>`);
      });
    }
    drawProvinceMarkers(countryId, provinceId);

    pinMarker.on('dragend', () => {
      const ll = pinMarker.getLatLng();
      pinCoords = { lat: ll.lat, lng: ll.lng };
    });
    map.on('click', e => {
      pinCoords = { lat: e.latlng.lat, lng: e.latlng.lng };
      pinMarker.setLatLng(e.latlng);
      toast(`تم تحديد النقطة (${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)})`);
    });

    document.getElementById('mapLayerSel').addEventListener('change', e => {
      map.removeLayer(currentLayer);
      currentLayer = layers[e.target.value] || layers.osm;
      currentLayer.addTo(map);
    });

    const cSel = document.getElementById('mapCountrySel');
    const pSel = document.getElementById('mapProvSel');
    cSel.addEventListener('change', () => {
      const c = getCountry(cSel.value);
      if (!c) return;
      pSel.innerHTML = c.provinces.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
      const fp = c.provinces[0];
      if (fp) {
        currentMapCenter = { lat: fp.lat, lng: fp.lng, countryId: c.id, provinceId: fp.id };
        map.setView([fp.lat, fp.lng], 12);
        pinMarker.setLatLng([fp.lat, fp.lng]);
        pinCoords = { lat: fp.lat, lng: fp.lng };
        drawProvinceMarkers(c.id, fp.id);
      }
    });
    pSel.addEventListener('change', () => {
      const p = getProvince(cSel.value, pSel.value);
      if (p) {
        currentMapCenter = { lat: p.lat, lng: p.lng, countryId: cSel.value, provinceId: p.id };
        map.setView([p.lat, p.lng], 12);
        pinMarker.setLatLng([p.lat, p.lng]);
        pinCoords = { lat: p.lat, lng: p.lng };
        drawProvinceMarkers(cSel.value, p.id);
      }
    });

    document.getElementById('btnMapMyLoc').addEventListener('click', () => {
      toast('جارٍ تحديد موقعك عبر GPS...');
      getUserLocation((loc, err) => {
        if (err || !loc) return toast(err || 'تعذر تحديد الموقع');
        map.setView([loc.lat, loc.lng], 14);
        pinMarker.setLatLng([loc.lat, loc.lng]);
        pinCoords = { lat: loc.lat, lng: loc.lng };
        L.circleMarker([loc.lat, loc.lng], { radius: 9, color: '#2563eb', fillColor: '#60a5fa', fillOpacity: 0.9 }).addTo(map).bindPopup('موقعك الحالي');
        toast('تم الانتقال لموقعك الحالي 📍');
      }, true);
    });

    document.getElementById('btnAddAtPin').addEventListener('click', () => {
      openPlaceFormModal({
        countryId: cSel.value,
        provinceId: pSel.value,
        lat: pinCoords.lat,
        lng: pinCoords.lng,
        autoReverseGeocode: true
      });
    });

    async function doTextSearch() {
      const q = document.getElementById('mapSearchInput').value.trim();
      if (!q) return toast('اكتب اسم المكان للبحث');
      const box = document.getElementById('nearbyResultsBox');
      box.innerHTML = `<div class="info-panel" style="text-align:center"><span class="loading-spinner dark"></span> جارٍ البحث في الخريطة العالمية...</div>`;
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&accept-language=ar&limit=10&q=${encodeURIComponent(q)}`);
        const items = await res.json();
        if (!items.length) {
          box.innerHTML = `<div class="empty-state">لم يُعثر على نتائج للبحث "${escapeHtml(q)}".</div>`;
          return;
        }
        const first = items[0];
        map.setView([Number(first.lat), Number(first.lon)], 14);
        pinCoords = { lat: Number(first.lat), lng: Number(first.lon) };
        pinMarker.setLatLng([pinCoords.lat, pinCoords.lng]);
        nearbyGroup.clearLayers();
        items.forEach(it => {
          L.circleMarker([Number(it.lat), Number(it.lon)], { radius: 7, color: '#d97706', fillColor: '#f59e0b', fillOpacity: 0.9 }).addTo(nearbyGroup)
            .bindPopup(escapeHtml(it.display_name));
        });
        window._discoveredCache = items.map(it => ({
          name: (it.name || it.display_name.split(',')[0]).trim(),
          address: it.display_name,
          lat: Number(it.lat),
          lng: Number(it.lon),
          cat: guessCategoryFromOsm(it.type, it.class)
        }));
        renderDiscoveredList(window._discoveredCache, cSel.value, pSel.value, 'نتائج البحث على الخريطة');
      } catch (e) {
        box.innerHTML = `<div class="empty-state">تعذر الاتصال بخدمة البحث بالخريطة. تحقق من الإنترنت.</div>`;
      }
    }
    document.getElementById('btnMapTextSearch').addEventListener('click', doTextSearch);
    document.getElementById('mapSearchInput').addEventListener('keydown', e => { if (e.key === 'Enter') doTextSearch(); });

    async function doNearbySearch() {
      const cat = document.getElementById('nearbyCatSel').value;
      const radius = Number(document.getElementById('nearbyRadiusSel').value || 3000);
      const center = map.getCenter();
      const box = document.getElementById('nearbyResultsBox');
      box.innerHTML = `<div class="info-panel" style="text-align:center"><span class="loading-spinner dark"></span> جارٍ البحث عن الأماكن المجاورة ضمن نطاق ${(radius/1000).toFixed(1)} كم...</div>`;
      const filterMap = {
        all: `nwr["amenity"~"restaurant|cafe|place_of_worship"](around:${radius},${center.lat},${center.lng});nwr["tourism"~"attraction|hotel|museum|viewpoint|theme_park"](around:${radius},${center.lat},${center.lng});nwr["leisure"~"park|water_park"](around:${radius},${center.lat},${center.lng});nwr["shop"~"mall|supermarket"](around:${radius},${center.lat},${center.lng});`,
        restaurants: `nwr["amenity"="restaurant"](around:${radius},${center.lat},${center.lng});`,
        cafes: `nwr["amenity"="cafe"](around:${radius},${center.lat},${center.lng});`,
        parks: `nwr["leisure"~"park|garden"](around:${radius},${center.lat},${center.lng});`,
        shrines: `nwr["amenity"="place_of_worship"](around:${radius},${center.lat},${center.lng});`,
        hotels: `nwr["tourism"~"hotel|guest_house|resort"](around:${radius},${center.lat},${center.lng});`,
        malls: `nwr["shop"~"mall|department_store"](around:${radius},${center.lat},${center.lng});`,
        markets: `nwr["amenity"="marketplace"](around:${radius},${center.lat},${center.lng});`,
        landmarks: `nwr["tourism"~"attraction|museum|monument|viewpoint"](around:${radius},${center.lat},${center.lng});`
      };
      const query = `[out:json][timeout:18];(${filterMap[cat] || filterMap.all});out center 35;`;
      try {
        const res = await fetch('https://overpass-api.de/api/interpreter', {
          method: 'POST',
          body: 'data=' + encodeURIComponent(query),
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        });
        const data = await res.json();
        const els = (data.elements || []).filter(el => el.tags && (el.tags['name:ar'] || el.tags.name));
        if (!els.length) {
          box.innerHTML = `<div class="empty-state">لم يُعثر على أماكن مسماة في هذه المنطقة. جرّب تكبير النطاق أو تحريك الخريطة.</div>`;
          return;
        }
        nearbyGroup.clearLayers();
        const list = els.slice(0, 30).map(el => {
          const t = el.tags;
          const plat = el.lat || (el.center && el.center.lat);
          const plng = el.lon || (el.center && el.center.lon);
          const name = t['name:ar'] || t.name;
          const guessedCat = cat !== 'all' ? cat : guessCategoryFromTags(t);
          return { name, lat: plat, lng: plng, cat: guessedCat, address: t['addr:street'] || t['addr:city'] || '', phone: t.phone || t['contact:phone'] || '' };
        }).filter(x => x.lat && x.lng);

        list.forEach((it, i) => {
          const ci = CAT_MAP[it.cat] || { icon: '📍', color: '#d97706' };
          const icon = L.divIcon({
            html: `<div style="background:${ci.color};color:#fff;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;border:2px solid #fff">${ci.icon}</div>`,
            className: '', iconSize: [26, 26], iconAnchor: [13, 13]
          });
          L.marker([it.lat, it.lng], { icon }).addTo(nearbyGroup)
            .bindPopup(`<strong>${escapeHtml(it.name)}</strong><br><button style="margin-top:5px;padding:4px 9px;border-radius:8px;background:#d97706;color:#fff;border:none;font-weight:700" onclick="window._saveDiscovered(${i},'${cSel.value}','${pSel.value}')">+ أضف للمحافظة</button>`);
        });
        window._discoveredCache = list;
        renderDiscoveredList(list, cSel.value, pSel.value, `الأماكن المجاورة المكتشفة (${list.length})`);
      } catch (e) {
        box.innerHTML = `<div class="empty-state">تعذر جلب الأماكن المجاورة حالياً. تأكد من الاتصال بالإنترنت.</div>`;
      }
    }
    document.getElementById('btnSearchNearby').addEventListener('click', doNearbySearch);

    if (initialQuery) doTextSearch();
    else if (autoNearby) doNearbySearch();
  }

  function guessCategoryFromTags(t) {
    if (t.amenity === 'restaurant') return 'restaurants';
    if (t.amenity === 'cafe') return 'cafes';
    if (t.amenity === 'place_of_worship') return 'shrines';
    if (t.amenity === 'marketplace') return 'markets';
    if (t.leisure === 'park' || t.leisure === 'garden') return 'parks';
    if (t.leisure === 'water_park') return 'entertainment';
    if (t.tourism === 'hotel' || t.tourism === 'guest_house' || t.tourism === 'resort') return 'hotels';
    if (t.tourism === 'theme_park') return 'entertainment';
    if (t.shop === 'mall' || t.shop === 'department_store') return 'malls';
    return 'landmarks';
  }
  function guessCategoryFromOsm(type, cls) {
    if (type === 'restaurant') return 'restaurants';
    if (type === 'cafe') return 'cafes';
    if (type === 'park' || type === 'garden') return 'parks';
    if (type === 'hotel') return 'hotels';
    if (type === 'mall') return 'malls';
    if (type === 'mosque' || type === 'place_of_worship') return 'shrines';
    return 'landmarks';
  }

  function renderDiscoveredList(list, countryId, provinceId, heading) {
    const prov = getProvince(countryId, provinceId);
    const box = document.getElementById('nearbyResultsBox');
    box.innerHTML = `<div class="info-panel" style="margin-top:10px">
      <h4>${heading} — الحفظ في: ${prov ? prov.name : ''}</h4>
      <div class="card-list">
        ${list.map((it, idx) => {
          const cat = CAT_MAP[it.cat] || { icon: '📍', name: 'مكان', color: '#0f766e' };
          return `<div class="item-card">
            <div class="place-cat-dot" style="background:${cat.color}">${cat.icon}</div>
            <div class="item-body">
              <h4 class="item-title">${escapeHtml(it.name)}</h4>
              <div class="badge-row">
                <span class="badge teal">${cat.name}</span>
                ${it.address ? `<span class="badge">${escapeHtml(it.address.slice(0, 40))}</span>` : ''}
              </div>
              <div style="display:flex;gap:6px;margin-top:8px">
                <button class="btn primary sm" onclick="window._saveDiscovered(${idx},'${countryId}','${provinceId}')">💾 حفظ في القسم</button>
                <button class="btn outline sm" onclick="window._openExternalNav(${it.lat},${it.lng},'${escapeHtml(it.name)}')">🧭 لوكيشن</button>
              </div>
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>`;
  }

  window._saveDiscovered = function (idx, countryId, provinceId) {
    const it = (window._discoveredCache || [])[idx];
    if (!it) return;
    const cid = document.getElementById('mapCountrySel') ? document.getElementById('mapCountrySel').value : countryId;
    const pid = document.getElementById('mapProvSel') ? document.getElementById('mapProvSel').value : provinceId;
    const newPlace = {
      id: 'usr-' + Date.now() + '-' + Math.floor(Math.random() * 999),
      countryId: cid,
      provinceId: pid,
      name: it.name,
      cat: it.cat || 'landmarks',
      lat: Number(it.lat),
      lng: Number(it.lng),
      address: it.address || '',
      phone: it.phone || '',
      desc: 'تم استيراده وحفظه من الخريطة والبحث المجاور.',
      openHours: '',
      tips: '',
      rating: 4.5,
      isCustom: true
    };
    STORE.customPlaces.unshift(newPlace);
    saveStore();
    const prov = getProvince(cid, pid);
    const cat = CAT_MAP[newPlace.cat] || { name: 'القسم' };
    toast(`✅ تم حفظ "${newPlace.name}" في ${prov ? prov.name : ''} (${cat.name})`);
  };

  // ===== نموذج إضافة / تعديل مكان مع منتقي خريطة =====
  function openPlaceFormModal(opts = {}) {
    const isEdit = !!opts.editPlaceId;
    const existing = isEdit ? findPlaceById(opts.editPlaceId) : null;
    const countryId = (existing ? existing.countryId : opts.countryId) || currentMapCenter.countryId || 'iraq';
    const provinceId = (existing ? existing.provinceId : opts.provinceId) || currentMapCenter.provinceId || 'baghdad';
    const pObj = getProvince(countryId, provinceId) || getCountry('iraq').provinces[0];
    const lat = existing ? existing.lat : (opts.lat || pObj.lat);
    const lng = existing ? existing.lng : (opts.lng || pObj.lng);

    const countryOpts = ALL_COUNTRIES.map(c => `<option value="${c.id}" ${c.id === countryId ? 'selected' : ''}>${c.flag} ${c.name}</option>`).join('');
    const provOpts = (getCountry(countryId) || getCountry('iraq')).provinces.map(p => `<option value="${p.id}" ${p.id === provinceId ? 'selected' : ''}>${p.name}</option>`).join('');
    const catOpts = CATEGORIES.filter(c => c.id !== 'all').map(c => `<option value="${c.id}" ${(existing ? existing.cat : (opts.cat || 'parks')) === c.id ? 'selected' : ''}>${c.icon} ${c.name}</option>`).join('');

    const root = document.getElementById('modalRoot');
    root.innerHTML = `<div class="modal-backdrop" id="formBackdrop" onclick="if(event.target.id==='formBackdrop') window._closeModal()">
      <div class="modal-sheet">
        <div class="sheet-handle"></div>
        <div class="modal-header">
          <h3>${isEdit ? '✏️ تعديل بيانات المكان' : '➕ إضافة مكان جديد من الخريطة'}</h3>
          <button class="icon-btn" onclick="window._closeModal()">✕</button>
        </div>

        <form id="placeForm">
          <div class="form-row">
            <div class="form-group">
              <label>الدولة</label>
              <select id="pfCountry" ${isEdit && !existing.isCustom ? 'disabled' : ''}>${countryOpts}</select>
            </div>
            <div class="form-group">
              <label>المحافظة / المدينة</label>
              <select id="pfProvince" ${isEdit && !existing.isCustom ? 'disabled' : ''}>${provOpts}</select>
            </div>
          </div>

          <div class="form-group">
            <label>القسم (يبقى محفوظاً كل قسم بقسمه)</label>
            <select id="pfCat">${catOpts}</select>
          </div>

          <div class="form-group">
            <label>اسم المكان *</label>
            <input id="pfName" type="text" required placeholder="مثال: مطعم أو متنزه أو مول..." value="${escapeHtml(existing ? existing.name : '')}" />
          </div>

          <div class="form-group">
            <label>الوصف</label>
            <textarea id="pfDesc" rows="2" placeholder="وصف مختصر عن المكان ومميزاته...">${escapeHtml(existing ? existing.desc : '')}</textarea>
          </div>

          <div class="form-group">
            <label>حدد الموقع على الخريطة (اضغط أو اسحب الدبوس)</label>
            <div class="map-shell" style="margin-bottom:6px">
              <div id="pickerMap"></div>
            </div>
            <div style="display:flex;gap:7px">
              <input id="pfLat" type="number" step="any" value="${Number(lat).toFixed(6)}" style="flex:1;direction:ltr" />
              <input id="pfLng" type="number" step="any" value="${Number(lng).toFixed(6)}" style="flex:1;direction:ltr" />
              <button type="button" class="btn soft sm" id="btnPickGPS">📡 GPS</button>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>العنوان</label>
              <input id="pfAddress" type="text" placeholder="الحي / الشارع" value="${escapeHtml(existing ? existing.address : '')}" />
            </div>
            <div class="form-group">
              <label>رقم الهاتف (اختياري)</label>
              <input id="pfPhone" type="tel" placeholder="07..." value="${escapeHtml(existing ? existing.phone : '')}" />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>أوقات العمل</label>
              <input id="pfHours" type="text" placeholder="09:00 ص – 11:00 م" value="${escapeHtml(existing ? existing.openHours : '')}" />
            </div>
            <div class="form-group">
              <label>التقييم (1–5)</label>
              <input id="pfRating" type="number" min="1" max="5" step="0.1" value="${existing && existing.rating ? existing.rating : '4.5'}" />
            </div>
          </div>

          <div class="form-group">
            <label>نصيحة للزائر</label>
            <input id="pfTips" type="text" placeholder="مثال: الأجمل وقت الغروب..." value="${escapeHtml(existing ? existing.tips : '')}" />
          </div>

          <button type="submit" class="btn primary full">${isEdit ? '💾 حفظ التعديلات' : '💾 حفظ المكان في القسم'}</button>
        </form>
      </div>
    </div>`;

    // Initialize picker map
    setTimeout(() => {
      destroyPickerMap();
      if (typeof L !== 'undefined') {
        const pm = L.map('pickerMap').setView([lat, lng], 13);
        pickerLeafletMap = pm;
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(pm);
        const pickerIcon = L.divIcon({
          html: `<div style="width:32px;height:40px;filter:drop-shadow(0 3px 6px rgba(0,0,0,0.4))"><svg viewBox="0 0 34 42" xmlns="http://www.w3.org/2000/svg"><path d="M17 0C7.6 0 0 7.6 0 17c0 12.2 17 25 17 25s17-12.8 17-25C34 7.6 26.4 0 17 0z" fill="#d97706" stroke="#fff" stroke-width="2.5"/><circle cx="17" cy="16" r="6.5" fill="#fff"/></svg></div>`,
          className: '',
          iconSize: [32, 40],
          iconAnchor: [16, 40]
        });
        const mk = L.marker([lat, lng], { draggable: true, icon: pickerIcon }).addTo(pm);
        const syncInputs = ll => {
          document.getElementById('pfLat').value = ll.lat.toFixed(6);
          document.getElementById('pfLng').value = ll.lng.toFixed(6);
        };
        mk.on('dragend', () => syncInputs(mk.getLatLng()));
        pm.on('click', e => { mk.setLatLng(e.latlng); syncInputs(e.latlng); });

        document.getElementById('btnPickGPS').addEventListener('click', () => {
          toast('جارٍ جلب إحداثياتك...');
          getUserLocation((loc, err) => {
            if (err || !loc) return toast(err || 'تعذر GPS');
            pm.setView([loc.lat, loc.lng], 15);
            mk.setLatLng([loc.lat, loc.lng]);
            syncInputs(loc);
            toast('تم تحديد موقعك الحالي 📍');
          }, true);
        });

        document.getElementById('pfCountry').addEventListener('change', e => {
          const c = getCountry(e.target.value);
          if (!c) return;
          document.getElementById('pfProvince').innerHTML = c.provinces.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
          const fp = c.provinces[0];
          if (fp) { pm.setView([fp.lat, fp.lng], 12); mk.setLatLng([fp.lat, fp.lng]); syncInputs(fp); }
        });
        document.getElementById('pfProvince').addEventListener('change', e => {
          const p = getProvince(document.getElementById('pfCountry').value, e.target.value);
          if (p) { pm.setView([p.lat, p.lng], 12); mk.setLatLng([p.lat, p.lng]); syncInputs(p); }
        });

        if (opts.autoReverseGeocode) {
          fetch(`https://nominatim.openstreetmap.org/reverse?format=json&accept-language=ar&lat=${lat}&lon=${lng}`)
            .then(r => r.json()).then(d => {
              const addr = document.getElementById('pfAddress');
              const nm = document.getElementById('pfName');
              if (addr && !addr.value && d.display_name) addr.value = d.display_name;
              if (nm && !nm.value && d.name) nm.value = d.name;
            }).catch(() => {});
        }
      }
    }, 100);

    document.getElementById('placeForm').addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('pfName').value.trim();
      if (!name) return toast('الرجاء إدخال اسم المكان');
      const data = {
        name,
        cat: document.getElementById('pfCat').value,
        desc: document.getElementById('pfDesc').value.trim(),
        lat: Number(document.getElementById('pfLat').value) || lat,
        lng: Number(document.getElementById('pfLng').value) || lng,
        address: document.getElementById('pfAddress').value.trim(),
        phone: document.getElementById('pfPhone').value.trim(),
        openHours: document.getElementById('pfHours').value.trim(),
        rating: Number(document.getElementById('pfRating').value) || 4.5,
        tips: document.getElementById('pfTips').value.trim()
      };
      if (isEdit && existing) {
        if (existing.isCustom) {
          const idx = STORE.customPlaces.findIndex(p => p.id === existing.id);
          if (idx >= 0) {
            STORE.customPlaces[idx] = Object.assign({}, STORE.customPlaces[idx], data, {
              countryId: document.getElementById('pfCountry').value,
              provinceId: document.getElementById('pfProvince').value
            });
          }
        } else {
          STORE.editedPlaces[existing.id] = data;
        }
        saveStore();
        closeModal();
        toast('✅ تم حفظ التعديلات بنجاح');
      } else {
        const cid = document.getElementById('pfCountry').value;
        const pid = document.getElementById('pfProvince').value;
        const created = Object.assign({ id: 'usr-' + Date.now(), countryId: cid, provinceId: pid, isCustom: true }, data);
        STORE.customPlaces.unshift(created);
        saveStore();
        closeModal();
        toast('✅ تمت إضافة المكان وحفظه في قسمه');
        if (currentRoute.name !== 'province' || currentRoute.provinceId !== pid) {
          navigate({ name: 'province', countryId: cid, provinceId: pid, tab: 'places', cat: data.cat });
          return;
        }
      }
      renderRoute();
    });
  }

  // ===== دليل أرقام الطوارئ الشامل =====
  function renderEmergencyDirectory(main) {
    main.innerHTML = `<div class="view">
      <div class="search-box" style="margin-bottom:12px">
        <span class="search-ic">🔍</span>
        <input id="emgSearch" type="search" placeholder="ابحث عن دولة أو محافظة..." />
      </div>
      <div id="emgList">${renderEmgCountries(ALL_COUNTRIES)}</div>
    </div>`;
    document.getElementById('emgSearch').addEventListener('input', e => {
      const q = e.target.value.trim();
      const filtered = ALL_COUNTRIES.filter(c => c.name.includes(q) || c.provinces.some(p => p.name.includes(q)));
      document.getElementById('emgList').innerHTML = renderEmgCountries(filtered);
    });
  }

  function renderEmgCountries(list) {
    if (!list.length) return `<div class="empty-state">لا توجد نتائج.</div>`;
    return list.map(c => `<div class="info-panel">
      <h4>${c.flag} ${c.name} <span style="font-size:0.76rem;color:var(--text-muted);margin-right:auto">${c.callingCode}</span></h4>
      <div class="emg-grid">
        ${(c.emergencies || []).map(em => `<div class="emg-card">
          <div class="emg-ic">${em.icon}</div>
          <div class="emg-info"><strong>${em.label}</strong><span>${em.number}</span></div>
          <button class="call-btn" onclick="window._dial('${em.number}')">📞 اتصال</button>
        </div>`).join('')}
      </div>
    </div>`).join('');
  }

  // ===== المفضلة والأماكن المضافة =====
  function renderFavorites(main, tab) {
    const favPlaces = STORE.favorites.map(id => findPlaceById(id)).filter(Boolean);
    const customPlaces = STORE.customPlaces.slice();
    const list = tab === 'fav' ? favPlaces : customPlaces;

    main.innerHTML = `<div class="view">
      <div class="tabs" style="grid-template-columns:1fr 1fr">
        <button class="tab-btn ${tab === 'fav' ? 'active' : ''}" onclick="window._switchFavTab('fav')">❤️ المفضلة (${favPlaces.length})</button>
        <button class="tab-btn ${tab === 'custom' ? 'active' : ''}" onclick="window._switchFavTab('custom')">➕ المضافة (${customPlaces.length})</button>
      </div>
      <div class="card-list">
        ${list.length ? list.map(pl => {
          const cat = CAT_MAP[pl.cat] || { icon: '📍', name: 'مكان', color: '#0f766e' };
          const c = getCountry(pl.countryId);
          const p = getProvince(pl.countryId, pl.provinceId);
          return `<div class="item-card clickable" onclick="window._openPlace('${pl.id}')">
            <div class="place-cat-dot" style="background:${cat.color}">${cat.icon}</div>
            <div class="item-body">
              <h4 class="item-title">${escapeHtml(pl.name)}</h4>
              <div class="badge-row">
                <span class="badge teal">${cat.name}</span>
                <span class="badge">${c ? c.flag + ' ' + (p ? p.name : c.name) : ''}</span>
              </div>
            </div>
          </div>`;
        }).join('') : `<div class="empty-state"><span class="es-ic">${tab === 'fav' ? '🤍' : '📍'}</span>${tab === 'fav' ? 'لم تحفظ أي مكان في المفضلة بعد.' : 'لم تضف أي مكان من الخريطة بعد.'}<br><button class="btn primary sm" style="margin-top:8px" onclick="window._openAddPlaceModal('iraq','baghdad')">➕ أضف مكاناً الآن</button></div>`}
      </div>
    </div>`;
  }

  // ===== الإعدادات والنسخ الاحتياطي =====
  function openSettingsModal() {
    const root = document.getElementById('modalRoot');
    root.innerHTML = `<div class="modal-backdrop" id="setBackdrop" onclick="if(event.target.id==='setBackdrop') window._closeModal()">
      <div class="modal-sheet">
        <div class="sheet-handle"></div>
        <div class="modal-header">
          <h3>⚙️ إعدادات دليلي السياحي</h3>
          <button class="icon-btn" onclick="window._closeModal()">✕</button>
        </div>
        <div class="info-panel">
          <h4>📊 إحصائيات التطبيق</h4>
          <div class="kv-grid">
            <div class="kv-box"><span>الدول المتوفرة</span><strong>${ALL_COUNTRIES.length} دولة</strong></div>
            <div class="kv-box"><span>إجمالي الأماكن</span><strong>${getAllPlaces().length} مكان</strong></div>
            <div class="kv-box"><span>أماكن أضفتها</span><strong>${STORE.customPlaces.length} مكان</strong></div>
            <div class="kv-box"><span>تعديلات محفوظة</span><strong>${Object.keys(STORE.editedPlaces).length} تعديل</strong></div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:9px">
          <button class="btn outline full" onclick="window._toggleTheme()">${STORE.theme === 'dark' ? '☀️ التبديل للوضع النهاري' : '🌙 التبديل للوضع الليلي'}</button>
          <button class="btn soft full" onclick="window._exportBackup()">💾 نسخ احتياطي (تصدير JSON)</button>
          <label class="btn soft full" style="cursor:pointer">📂 استعادة نسخة احتياطية<input type="file" accept=".json" style="display:none" onchange="window._importBackup(event)" /></label>
          <button class="btn danger full" onclick="window._resetUserData()">⚠️ إعادة تعيين الأماكن المضافة والتعديلات</button>
        </div>
        <p style="font-size:0.74rem;color:var(--text-muted);text-align:center;margin-top:14px">
          تطبيق <strong>دليلي السياحي</strong> • الإصدار 1.0<br>
          الطقس عبر Open-Meteo • الخرائط عبر OpenStreetMap • حفظ محلي دائم
        </p>
      </div>
    </div>`;
  }

  function closeModal() {
    destroyPickerMap();
    document.getElementById('modalRoot').innerHTML = '';
  }

  // ===== ربط الأحداث العالمية =====
  window._closeModal = closeModal;
  window._navContinent = id => navigate({ name: 'continent', continentId: id });
  window._navCountry = id => navigate({ name: 'country', countryId: id });
  window._navProvince = (cid, pid) => navigate({ name: 'province', countryId: cid, provinceId: pid, tab: 'places', cat: 'all' });
  window._switchProvTab = (cid, pid, tab) => navigate({ name: 'province', countryId: cid, provinceId: pid, tab, cat: 'all' }, false);
  window._filterProvCat = (cid, pid, cat) => navigate({ name: 'province', countryId: cid, provinceId: pid, tab: 'places', cat }, false);
  window._navMap = (lat, lng, cid, pid, autoNearby) => navigate({ name: 'map', lat, lng, countryId: cid, provinceId: pid, autoNearby: !!autoNearby });
  window._navMapSearch = q => navigate({ name: 'map', initialQuery: q });
  window._openPlace = openPlaceModal;
  window._openAddPlaceModal = (cid, pid) => openPlaceFormModal({ countryId: cid, provinceId: pid });
  window._openEditPlaceModal = id => openPlaceFormModal({ editPlaceId: id });
  window._dial = dialNumber;
  window._openExternalNav = openExternalNavigation;
  window._switchFavTab = tab => navigate({ name: 'favorites', tab }, false);
  window._toggleTheme = () => {
    applyTheme(STORE.theme === 'dark' ? 'light' : 'dark');
    saveStore();
  };
  window._exportBackup = () => {
    const dataStr = JSON.stringify({
      customPlaces: STORE.customPlaces,
      editedPlaces: STORE.editedPlaces,
      deletedPlaceIds: STORE.deletedPlaceIds,
      favorites: STORE.favorites
    }, null, 2);
    if (hasNative() && typeof window.AndroidBridge.shareText === 'function') {
      window.AndroidBridge.shareText('نسخة احتياطية دليلي السياحي', dataStr);
    } else {
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'dalili-backup.json'; a.click();
      URL.revokeObjectURL(url);
    }
    toast('تم تجهيز النسخة الاحتياطية ✅');
  };
  window._importBackup = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (Array.isArray(parsed.customPlaces)) STORE.customPlaces = parsed.customPlaces;
        if (parsed.editedPlaces) STORE.editedPlaces = parsed.editedPlaces;
        if (Array.isArray(parsed.deletedPlaceIds)) STORE.deletedPlaceIds = parsed.deletedPlaceIds;
        if (Array.isArray(parsed.favorites)) STORE.favorites = parsed.favorites;
        saveStore();
        closeModal();
        renderRoute();
        toast('تمت استعادة النسخة الاحتياطية بنجاح ✅');
      } catch (err) {
        toast('ملف غير صالح!');
      }
    };
    reader.readAsText(file);
  };
  window._resetUserData = () => {
    if (!confirm('هل تريد حذف جميع الأماكن التي أضفتها والتعديلات والعودة للبيانات الأصلية؟')) return;
    const t = STORE.theme;
    STORE = defaultStore();
    STORE.theme = t;
    saveStore();
    closeModal();
    renderRoute();
    toast('تمت إعادة تعيين البيانات');
  };

  // أزرار الشريط العلوي والسفلي
  document.getElementById('btnBack').addEventListener('click', goBack);
  document.getElementById('brandTap').addEventListener('click', () => { navStack = []; navigate({ name: 'home' }, false); });
  document.getElementById('btnTheme').addEventListener('click', window._toggleTheme);
  document.getElementById('btnSettings').addEventListener('click', openSettingsModal);

  document.querySelectorAll('#bottomNav .nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const n = btn.dataset.nav;
      if (n === 'home') { navStack = []; navigate({ name: 'home' }, false); }
      else if (n === 'map') navigate({ name: 'map', lat: currentMapCenter.lat, lng: currentMapCenter.lng, countryId: currentMapCenter.countryId, provinceId: currentMapCenter.provinceId });
      else if (n === 'add') openPlaceFormModal({ countryId: currentMapCenter.countryId, provinceId: currentMapCenter.provinceId });
      else if (n === 'emergency') navigate({ name: 'emergency' });
      else if (n === 'favorites') navigate({ name: 'favorites', tab: 'fav' });
    });
  });

  // التشغيل الأول
  renderRoute();
})();
