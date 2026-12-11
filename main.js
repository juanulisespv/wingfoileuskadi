// Wingfoil Euskadi - Main JS file containing interactive components

document.addEventListener('DOMContentLoaded', () => {
  initCommon();
  initOnePageScroll();
  initSpotsMap();
  initSpotForecasts();
  initFAQ();
  initWizard();
  initCatalog();
  initContact();
  initDisciplineTabs();
  initDeferredVideo();
  initCourseModal();
  initBackgroundVideos();
  initCookieConsent();
});

// ==========================================
// COMMON ACTIONS (Header scroll & Mobile Nav)
// ==========================================
function initCommon() {
  const header = document.querySelector('.header');
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav');

  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      nav.classList.toggle('active');
      
      const spans = hamburger.querySelectorAll('span');
      if (nav.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    // Close mobile menu when clicking links
    nav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }
}

// ==========================================
// ONE-PAGE SCROLL SPY, PROGRESS BAR & UI FX
// ==========================================
function initOnePageScroll() {
  const progressBar = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // 1. Back to Top Click
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 2. IntersectionObserver-based ScrollSpy (0 forced reflows)
  if ('IntersectionObserver' in window && sections.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '-15% 0px -65% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          if (id) {
            navLinks.forEach(link => {
              if (link.getAttribute('href') === `#${id}`) {
                link.classList.add('active');
              } else {
                link.classList.remove('active');
              }
            });
          }
        }
      });
    }, observerOptions);

    sections.forEach(sec => observer.observe(sec));
  }

  // 3. RAF-throttled scroll handler for Progress Bar & Back to Top button
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (docHeight > 0) ? (scrollTop / docHeight) * 100 : 0;
        
        if (progressBar) {
          progressBar.style.width = `${progress}%`;
        }

        if (backToTopBtn) {
          if (scrollTop > 400) {
            backToTopBtn.classList.add('visible');
          } else {
            backToTopBtn.classList.remove('visible');
          }
        }

        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // Instant active feedback on nav link click
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  });

  // 4. Section Reveal on Scroll
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.08 });

  sections.forEach(sec => {
    sec.classList.add('reveal-section');
    revealObserver.observe(sec);
  });
}


// ==========================================
// WEATHER — OPEN-METEO LIVE API (index.html)
// Coordenadas: Escuela Wingfoil Euskadi, Ullibarri-Gamboa
// lat: 42.9062, lon: -2.5449
// ==========================================
function initWeather() {
  const btnRefresh = document.getElementById('btn-refresh');
  if (!btnRefresh) return;

  const LAT = 42.9062;
  const LON = -2.5449;

  // Open-Meteo API — datos actuales + previsión 5 días en nudos
  const API_URL = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}` +
    `&current=temperature_2m,wind_speed_10m,wind_direction_10m,wind_gusts_10m` +
    `&daily=wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant,temperature_2m_max,temperature_2m_min` +
    `&wind_speed_unit=kn&timezone=Europe%2FMadrid&forecast_days=5`;

  // Converts wind degrees to compass label
  function degreesToCompass(deg) {
    const dirs = ['Norte (N)', 'NNE', 'Noreste (NE)', 'ENE', 'Este (E)', 'ESE', 'Sureste (SE)', 'SSE',
                  'Sur (S)', 'SSO', 'Suroeste (SO)', 'OSO', 'Oeste (O)', 'ONO', 'Noroeste (NO)', 'NNO'];
    return dirs[Math.round(deg / 22.5) % 16];
  }

  // Short compass arrow for forecast strip
  function degreesToArrow(deg) {
    const arrows = ['↓','↙','←','↖','↑','↗','→','↘'];
    return arrows[Math.round(deg / 45) % 8];
  }

  // Evaluates wingfoil conditions by wind speed (knots)
  function evaluateConditions(windKts, gustKts) {
    if (windKts < 8) {
      return { cls: 'status-caution', icon: '', text: 'Viento flojo. No apto para wingfoil. Ideal para SUP y remo.' };
    } else if (windKts >= 8 && windKts <= 12) {
      return { cls: 'status-caution', icon: '', text: `Brisa ligera (${Math.round(windKts)} kts). Condiciones iniciales, mejor con alas grandes (4-5m).` };
    } else if (windKts > 12 && windKts <= 25 && gustKts <= 32) {
      return { cls: 'status-optimal', icon: '', text: `¡Condiciones óptimas para wingfoil! (${Math.round(windKts)} kts). Todos los niveles pueden navegar.` };
    } else if (windKts > 25 && windKts <= 32) {
      return { cls: 'status-caution', icon: '', text: `Viento fuerte (${Math.round(windKts)} kts). Solo para riders avanzados. Consultar con instructor.` };
    } else {
      return { cls: 'status-danger', icon: '', text: `Viento extremo (${Math.round(windKts)} kts). Navegación NO recomendada. Peligro.` };
    }
  }

  // Short status label for forecast cards
  function forecastStatus(windKts) {
    if (windKts < 8)  return { cls: 'f-bad',     label: 'Flojo' };
    if (windKts <= 12) return { cls: 'f-ok',      label: 'Iniciación' };
    if (windKts <= 25) return { cls: 'f-good',    label: '✔ Óptimo' };
    if (windKts <= 32) return { cls: 'f-strong',  label: 'Fuerte' };
    return               { cls: 'f-bad',           label: 'Extremo' };
  }

  // Formats date as short day name
  function formatDay(dateStr, index) {
    if (index === 0) return 'Hoy';
    if (index === 1) return 'Mañana';
    const date = new Date(dateStr + 'T12:00:00');
    return date.toLocaleDateString('es-ES', { weekday: 'short' }).replace('.', '');
  }

  async function fetchWeather() {
    const loadingEl  = document.getElementById('weather-loading');
    const dataEl     = document.getElementById('weather-data');
    const badgeEl    = document.getElementById('weather-live-badge');

    // Show loading skeleton
    if (loadingEl) loadingEl.style.display = 'block';
    if (dataEl)    dataEl.style.display    = 'none';

    // Spin the refresh button
    btnRefresh.classList.add('spinning');

    try {
      const res  = await fetch(API_URL);
      if (!res.ok) throw new Error('Network error');
      const data = await res.json();

      const cur  = data.current;
      const day  = data.daily;

      // --- Current conditions ---
      const windKts = cur.wind_speed_10m;
      const gustKts = cur.wind_gusts_10m;
      const tempC   = cur.temperature_2m;
      const dirDeg  = cur.wind_direction_10m;

      document.getElementById('wind-value').textContent = `${Math.round(windKts)} kts`;
      document.getElementById('dir-value').textContent  = degreesToCompass(dirDeg);
      document.getElementById('temp-value').textContent = `${Math.round(tempC)}°C`;
      document.getElementById('gust-value').textContent = `${Math.round(gustKts)} kts`;

      const { cls, icon, text } = evaluateConditions(windKts, gustKts);
      const banner = document.getElementById('weather-status-banner');
      banner.textContent = `${icon} ${text}`;
      banner.className = `weather-status ${cls}`;

      // --- 5-day forecast strip ---
      const strip = document.getElementById('forecast-strip');
      if (strip && day) {
        strip.innerHTML = '';
        day.time.forEach((dateStr, i) => {
          const w   = day.wind_speed_10m_max[i];
          const g   = day.wind_gusts_10m_max[i];
          const d   = day.wind_direction_10m_dominant[i];
          const tH  = day.temperature_2m_max[i];
          const tL  = day.temperature_2m_min[i];
          const st  = forecastStatus(w);
          const card = document.createElement('div');
          card.className = `forecast-card ${st.cls}`;
          card.innerHTML = `
            <span class="fc-day">${formatDay(dateStr, i)}</span>
            <span class="fc-arrow" title="${degreesToCompass(d)}">${degreesToArrow(d)}</span>
            <span class="fc-wind">${Math.round(w)} kts</span>
            <span class="fc-gust">↑${Math.round(g)}</span>
            <span class="fc-temp">${Math.round(tH)}° / ${Math.round(tL)}°</span>
            <span class="fc-status">${st.label}</span>
          `;
          strip.appendChild(card);
        });
      }

      // --- Show data, update timestamp ---
      const now = new Date().toLocaleString('es-ES', { hour:'2-digit', minute:'2-digit', day:'2-digit', month:'2-digit' });
      document.getElementById('weather-updated').textContent = `Actualizado: ${now} · Fuente: Open-Meteo`;
      if (badgeEl) { badgeEl.textContent = 'EN VIVO'; badgeEl.style.opacity = '1'; }

      if (loadingEl) loadingEl.style.display = 'none';
      if (dataEl)    dataEl.style.display    = 'block';

    } catch (err) {
      console.error('Weather fetch error:', err);
      if (loadingEl) loadingEl.innerHTML = '<p style="color:#ef4444;font-size:0.85rem;">No se pudo obtener el tiempo. Comprueba tu conexión.</p>';
      if (badgeEl)   { badgeEl.textContent = 'Sin datos'; badgeEl.style.opacity = '0.6'; }
    } finally {
      btnRefresh.classList.remove('spinning');
    }
  }

  // Fetch on load and on button click
  fetchWeather();
  btnRefresh.addEventListener('click', fetchWeather);
}

// ==========================================
// INTERACTIVE SPOTS MAP WITH TABS + ZOOM CONTROLS (index.html)
// ==========================================
function initSpotsMap() {
  const tabBtns   = document.querySelectorAll('.spot-tab-btn');
  const details   = document.querySelectorAll('.spot-detail');
  const mapFrames = document.querySelectorAll('.spot-map-frame');
  const zoomIn    = document.getElementById('map-zoom-in');
  const zoomOut   = document.getElementById('map-zoom-out');
  const zoomLabel = document.getElementById('map-zoom-label');

  if (tabBtns.length === 0) return;

  // Coords & zoom state per spot
  const spotData = {
    garaio:  { q: '42.906222,-2.544861',  zoom: 15 },
    nautico: { q: '42.941174,-2.602010',  zoom: 15 },
    landa:   { q: '42.950869,-2.588104',  zoom: 15 },
  };
  const MIN_ZOOM = 10;
  const MAX_ZOOM = 18;

  let activeSpotId = 'garaio';

  function buildSrc(spotId) {
    const d = spotData[spotId];
    return `https://maps.google.com/maps?q=${d.q}&z=${d.zoom}&output=embed`;
  }

  function refreshZoomLabel() {
    if (zoomLabel) zoomLabel.textContent = spotData[activeSpotId].zoom;
    if (zoomIn)  zoomIn.disabled  = spotData[activeSpotId].zoom >= MAX_ZOOM;
    if (zoomOut) zoomOut.disabled = spotData[activeSpotId].zoom <= MIN_ZOOM;
  }

  function activateSpot(spotId) {
    activeSpotId = spotId;

    // Tabs styling
    tabBtns.forEach(btn => {
      const isActive = btn.getAttribute('data-spot') === spotId;
      btn.classList.toggle('active', isActive);
      btn.style.background  = isActive ? 'var(--accent-teal)' : 'var(--bg-card)';
      btn.style.color       = isActive ? '#fff'               : 'var(--text-primary)';
      btn.style.borderColor = isActive ? 'var(--accent-teal)' : 'var(--border-color)';
    });

    // Detail cards
    details.forEach(d => d.classList.remove('active'));
    const targetDetail = document.getElementById(`spot-${spotId}`);
    if (targetDetail) targetDetail.classList.add('active');

    // Map iframes
    mapFrames.forEach(f => {
      const isTarget = f.id === `map-${spotId}`;
      f.style.display = isTarget ? 'block' : 'none';
      if (isTarget) f.src = buildSrc(spotId);
    });

    refreshZoomLabel();
  }

  // Zoom button handlers
  if (zoomIn) {
    zoomIn.addEventListener('click', () => {
      if (spotData[activeSpotId].zoom < MAX_ZOOM) {
        spotData[activeSpotId].zoom++;
        const frame = document.getElementById(`map-${activeSpotId}`);
        if (frame) frame.src = buildSrc(activeSpotId);
        refreshZoomLabel();
      }
    });
  }

  if (zoomOut) {
    zoomOut.addEventListener('click', () => {
      if (spotData[activeSpotId].zoom > MIN_ZOOM) {
        spotData[activeSpotId].zoom--;
        const frame = document.getElementById(`map-${activeSpotId}`);
        if (frame) frame.src = buildSrc(activeSpotId);
        refreshZoomLabel();
      }
    });
  }

  // Hover effect on zoom buttons
  [zoomIn, zoomOut].forEach(btn => {
    if (!btn) return;
    btn.addEventListener('mouseenter', () => btn.style.background = '#f0f0f0');
    btn.addEventListener('mouseleave', () => btn.style.background = 'rgba(255,255,255,0.95)');
  });

  // Tab click handlers
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-spot');
      activateSpot(id);
      // Lazy-load forecast for this spot on first click
      if (window.loadSpotForecast) window.loadSpotForecast(id);
    });
  });

  // Init zoom label
  refreshZoomLabel();
}


// ==========================================
// SPOT MINI-FORECASTS — Open-Meteo per-spot (index.html)
// ==========================================
function initSpotForecasts() {
  const containers = document.querySelectorAll('.spot-forecast');
  if (containers.length === 0) return;

  const loaded = {};   // Track which spots have already been fetched
  const spotData = {}; // Store raw response per spot to render hourly details

  function degreesToCompass(deg) {
    const dirs = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSO','SO','OSO','O','ONO','NO','NNO'];
    return dirs[Math.round(deg / 22.5) % 16];
  }
  function degreesToArrow(deg) {
    const arrows = ['↓','↙','←','↖','↑','↗','→','↘'];
    return arrows[Math.round(deg / 45) % 8];
  }
  function forecastStatus(w) {
    if (w < 8)  return { cls:'f-bad',    label:'Flojo'     };
    if (w <= 12) return { cls:'f-ok',    label:'Iniciación'};
    if (w <= 25) return { cls:'f-good',  label:'✔ Óptimo' };
    if (w <= 32) return { cls:'f-strong',label:'Fuerte'    };
    return               { cls:'f-bad',  label:'Extremo'   };
  }
  function conditionBanner(w, g) {
    if (w < 8)         return { cls:'status-caution', text:`Viento flojo (${Math.round(w)} kts). No apto para wingfoil.` };
    if (w <= 12)       return { cls:'status-caution', text:`Brisa ligera (${Math.round(w)} kts). Iniciación con alas grandes.` };
    if (w <= 25 && g <= 32) return { cls:'status-optimal', text:`¡Condiciones óptimas! (${Math.round(w)} kts). Aptos todos los niveles.` };
    if (w <= 32)       return { cls:'status-caution', text:`Viento fuerte (${Math.round(w)} kts). Solo riders avanzados.` };
    return                    { cls:'status-danger',  text:`Viento extremo (${Math.round(w)} kts). NO recomendado.` };
  }
  function formatDay(dateStr, i) {
    if (i === 0) return 'Hoy';
    if (i === 1) return 'Mañana';
    return new Date(dateStr + 'T12:00:00').toLocaleDateString('es-ES', { weekday:'short' }).replace('.','');
  }

  function renderHourly(spotId, dayIdx, dateStr) {
    const el = document.getElementById(`forecast-${spotId}`);
    if (!el) return;

    const cardContent = el.querySelector('.spot-weather-card-content');
    if (!cardContent) return;

    let hourlyContainer = cardContent.querySelector('.hourly-forecast-box');
    if (!hourlyContainer) {
      hourlyContainer = document.createElement('div');
      hourlyContainer.className = 'hourly-forecast-box';
      cardContent.appendChild(hourlyContainer);
    }

    const data = spotData[spotId];
    if (!data || !data.hourly) return;

    const hourly = data.hourly;
    const startIdx = dayIdx * 24;

    let hourlyCardsHTML = '';
    // Show active hours from 07:00 to 22:00
    for (let h = 7; h <= 22; h++) {
      const idx = startIdx + h;
      if (!hourly.time[idx]) continue;
      const timeStr = hourly.time[idx];
      const hourLabel = timeStr.split('T')[1] || `${h}:00`;
      const w = hourly.wind_speed_10m[idx];
      const g = hourly.wind_gusts_10m[idx];
      const d = hourly.wind_direction_10m[idx];
      const t = hourly.temperature_2m[idx];
      const st = forecastStatus(w);

      hourlyCardsHTML += `
        <div class="hourly-card ${st.cls}">
          <span class="hc-time">${hourLabel}</span>
          <span class="hc-arrow" title="${degreesToCompass(d)}">${degreesToArrow(d)}</span>
          <span class="hc-wind">${Math.round(w)} kts</span>
          <span class="hc-gust">Rachas ${Math.round(g)} kts</span>
          <span class="hc-temp">${Math.round(t)}°</span>
        </div>`;
    }

    const dayName = formatDay(dateStr, dayIdx);
    const dateFormatted = new Date(dateStr + 'T12:00:00').toLocaleDateString('es-ES', { day:'numeric', month:'short' });

    hourlyContainer.innerHTML = `
      <div class="hourly-header">
        <div class="hourly-title-wrapper">
          <span>Previsión por horas: <strong>${dayName}</strong> (${dateFormatted})</span>
        </div>
        <div class="hourly-actions">
          <button class="hourly-nav-btn hourly-prev-btn" title="Ver horas anteriores" aria-label="Anterior">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button class="hourly-nav-btn hourly-next-btn" title="Ver horas siguientes" aria-label="Siguiente">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>
          </button>
          <button class="hourly-close-btn" title="Cerrar detalle por horas" aria-label="Cerrar">✕ Cerrar</button>
        </div>
      </div>
      <div class="hourly-strip">${hourlyCardsHTML}</div>`;

    // Attach navigation scroll handlers
    const stripEl = hourlyContainer.querySelector('.hourly-strip');
    const prevBtn = hourlyContainer.querySelector('.hourly-prev-btn');
    const nextBtn = hourlyContainer.querySelector('.hourly-next-btn');

    if (prevBtn && stripEl) {
      prevBtn.onclick = () => stripEl.scrollBy({ left: -240, behavior: 'smooth' });
    }
    if (nextBtn && stripEl) {
      nextBtn.onclick = () => stripEl.scrollBy({ left: 240, behavior: 'smooth' });
    }

    // Attach close button listener
    const closeBtn = hourlyContainer.querySelector('.hourly-close-btn');
    if (closeBtn) {
      closeBtn.onclick = () => {
        hourlyContainer.remove();
        el.querySelectorAll('.forecast-card').forEach(c => c.classList.remove('active-day'));
      };
    }
  }

  async function loadSpotForecast(spotId) {
    if (loaded[spotId]) return;      // Already fetched
    const el  = document.getElementById(`forecast-${spotId}`);
    if (!el) return;
    const lat = el.dataset.lat;
    const lon = el.dataset.lon;

    // Show loading
    el.innerHTML = `
      <div style="margin-top:14px; padding:12px; border-radius:var(--radius-md); background:var(--bg-primary); border:1px solid var(--border-color); font-size:0.82rem; color:var(--text-light);">
        <div class="weather-skeleton" style="height:10px; border-radius:4px; background:var(--border-color); margin-bottom:6px; animation:skeleton-pulse 1.5s infinite;"></div>
        <div class="weather-skeleton" style="height:10px; border-radius:4px; background:var(--border-color); width:70%; animation:skeleton-pulse 1.5s infinite;"></div>
        <p style="margin-top:8px; font-size:0.78rem;">Cargando previsión…</p>
      </div>`;

    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
        `&current=temperature_2m,wind_speed_10m,wind_direction_10m,wind_gusts_10m` +
        `&hourly=wind_speed_10m,wind_gusts_10m,wind_direction_10m,temperature_2m` +
        `&daily=wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant,temperature_2m_max,temperature_2m_min` +
        `&wind_speed_unit=kn&timezone=Europe%2FMadrid&forecast_days=5`;
      const res  = await fetch(url);
      if (!res.ok) throw new Error();
      const data = await res.json();
      spotData[spotId] = data;

      const cur  = data.current;
      const day  = data.daily;

      const { cls: bCls, text: bText } = conditionBanner(cur.wind_speed_10m, cur.wind_gusts_10m);

      // Build forecast cards HTML
      let forecastHTML = '';
      if (day) {
        day.time.forEach((dateStr, i) => {
          const w  = day.wind_speed_10m_max[i];
          const g  = day.wind_gusts_10m_max[i];
          const d  = day.wind_direction_10m_dominant[i];
          const tH = day.temperature_2m_max[i];
          const tL = day.temperature_2m_min[i];
          const st = forecastStatus(w);
          forecastHTML += `
            <div class="forecast-card ${st.cls} clickable" data-day="${i}" data-date="${dateStr}" title="Haz clic para ver la previsión por horas">
              <span class="fc-day">${formatDay(dateStr, i)}</span>
              <span class="fc-arrow" title="${degreesToCompass(d)}">${degreesToArrow(d)}</span>
              <span class="fc-wind">${Math.round(w)} kts</span>
              <span class="fc-gust">Rachas ${Math.round(g)} kts</span>
              <span class="fc-temp">${Math.round(tH)}° / ${Math.round(tL)}°</span>
              <span class="fc-status">${st.label}</span>
            </div>`;
        });
      }

      const timeFormatted = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

      el.innerHTML = `
        <div class="spot-weather-card-content">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:12px; padding-bottom:8px; border-bottom:1px dashed var(--border-color);">
            <span style="font-size:0.8rem; font-weight:700; color:var(--text-primary);">Medición de las ${timeFormatted}h · Datos en vivo</span>
            <span style="font-size:0.72rem; color:var(--text-light);">Fuente: Open-Meteo</span>
          </div>
          <div class="spot-weather-stats-grid">
            <div class="weather-item"><span class="weather-label">Viento</span><span class="weather-value" style="font-size:0.95rem;">${Math.round(cur.wind_speed_10m)} kts</span></div>
            <div class="weather-item"><span class="weather-label">Dirección</span><span class="weather-value" style="font-size:0.95rem;">${degreesToCompass(cur.wind_direction_10m)}</span></div>
            <div class="weather-item"><span class="weather-label">Rachas</span><span class="weather-value" style="font-size:0.95rem;">${Math.round(cur.wind_gusts_10m)} kts</span></div>
            <div class="weather-item"><span class="weather-label">Temp.</span><span class="weather-value" style="font-size:0.95rem;">${Math.round(cur.temperature_2m)}°C</span></div>
          </div>
          <div class="weather-status ${bCls}" style="margin-bottom:12px; font-size:0.82rem;">${bText}</div>
          <p class="forecast-strip-title">Previsión 5 días</p>
          <div class="forecast-strip">${forecastHTML}</div>
          <div style="margin-top:10px; text-align:right; font-size:0.72rem; color:var(--accent-teal); font-weight:600;">
            Pulsa en la ficha de cada día para ver la previsión por horas
          </div>
        </div>`;

      // Attach card click handlers for hourly forecast
      const cardEls = el.querySelectorAll('.forecast-card.clickable');
      cardEls.forEach((card) => {
        card.addEventListener('click', () => {
          const dayIdx = parseInt(card.dataset.day, 10);
          const dateStr = card.dataset.date;
          
          if (card.classList.contains('active-day')) {
            card.classList.remove('active-day');
            const hBox = el.querySelector('.hourly-forecast-box');
            if (hBox) hBox.remove();
          } else {
            cardEls.forEach(c => c.classList.remove('active-day'));
            card.classList.add('active-day');
            renderHourly(spotId, dayIdx, dateStr);
          }
        });
      });

      loaded[spotId] = true;
    } catch (err) {
      console.error(err);
      el.innerHTML = `<p style="margin-top:10px; font-size:0.82rem; color:var(--text-light);">No se pudo cargar la previsión.</p>`;
    }
  }

  // Expose function globally so initSpotsMap can call it
  window.loadSpotForecast = loadSpotForecast;

  // Load Garaio immediately (default active spot)
  loadSpotForecast('garaio');
}

// ==========================================
// FAQ COLLAPSIBLE ACCORDION & LIVE SEARCH (FAQ.html)
// ==========================================
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  const searchInput = document.querySelector('.search-input');
  
  if (faqItems.length === 0) return;

  // Toggle accordion
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');
    
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      
      // Close other accordion items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-content').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // Search filter
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      
      faqItems.forEach(item => {
        const question = item.querySelector('.faq-trigger').textContent.toLowerCase();
        const answer = item.querySelector('.faq-body').textContent.toLowerCase();
        
        if (question.includes(query) || answer.includes(query)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }
}

// ==========================================
// INTERACTIVE COURSE MATCH WIZARD (escuela.html)
// ==========================================
function initWizard() {
  const wizard = document.getElementById('course-wizard');
  if (!wizard) return;

  const steps = wizard.querySelectorAll('.wizard-step');
  const nextBtns = wizard.querySelectorAll('.btn-next');
  const prevBtns = wizard.querySelectorAll('.btn-prev');
  const optionCards = wizard.querySelectorAll('.wizard-option-card');
  const resultBox = document.getElementById('wizard-result');
  const resultTitle = document.getElementById('result-course-title');
  const resultDesc = document.getElementById('result-course-desc');

  let selections = {
    sportExp: '', // 'yes', 'no'
    windExp: '',  // 'yes', 'no'
    objective: '', // 'learn', 'foil'
    groupSize: '' // 'solo', 'pareja'
  };

  optionCards.forEach(card => {
    card.addEventListener('click', () => {
      const stepEl = card.closest('.wizard-step');
      const question = stepEl.getAttribute('data-question');
      const value = card.getAttribute('data-value');

      // Select sibling cards in same step
      stepEl.querySelectorAll('.wizard-option-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      
      selections[question] = value;

      // Enable the next button for this step
      const nextBtn = stepEl.querySelector('.btn-next');
      if (nextBtn) nextBtn.disabled = false;
    });
  });

  nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentStep = btn.closest('.wizard-step');
      const currentStepIndex = parseInt(currentStep.getAttribute('data-step'));
      const nextStepIndex = currentStepIndex + 1;

      currentStep.classList.remove('active');

      if (nextStepIndex <= steps.length) {
        const nextStep = wizard.querySelector(`.wizard-step[data-step="${nextStepIndex}"]`);
        nextStep.classList.add('active');
      } else {
        // Calculate result
        showWizardResult();
      }
    });
  });

  prevBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentStep = btn.closest('.wizard-step');
      const currentStepIndex = parseInt(currentStep.getAttribute('data-step'));
      const prevStepIndex = currentStepIndex - 1;

      currentStep.classList.remove('active');
      const prevStep = wizard.querySelector(`.wizard-step[data-step="${prevStepIndex}"]`);
      prevStep.classList.add('active');
      
      // Hide results if we go back
      resultBox.style.display = 'none';
    });
  });

  function showWizardResult() {
    resultBox.style.display = 'block';
    
    // Logic for course matches
    if ((selections.sportExp === 'yes' && selections.windExp === 'yes') || selections.objective === 'foil') {
      resultTitle.innerHTML = 'Curso de Perfeccionamiento';
      resultDesc.innerHTML = 'Ya posees experiencia en tablas y viento. Podemos ir directos a perfeccionar tu técnica con el ala Wing y el Foil, optimizando tu vuelo sobre el agua y trasluchadas (jibes) avanzadas.';
    } else if (selections.groupSize === 'pareja') {
      resultTitle.innerHTML = 'Curso de Iniciación Acompañado';
      resultDesc.innerHTML = 'Aprenderéis juntos las bases del Wingfoil en el agua plana del embalse, ya seáis pareja, amigos o familiares. Os equiparemos con material F-One específico para vuestro nivel. ¡La mejor experiencia para compartir!';
    } else {
      resultTitle.innerHTML = 'Curso de Iniciación';
      resultDesc.innerHTML = 'Tu mejor opción es empezar desde los cimientos. Te enseñaremos rumbos de viento, estabilidad y manejo del ala Wing en el agua plana del embalse. ¡Seguridad y diversión garantizadas!';
    }

    resultBox.scrollIntoView({ behavior: 'smooth' });
  }

  // Reset button
  const btnReset = document.getElementById('btn-reset-wizard');
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      resultBox.style.display = 'none';
      steps.forEach(s => s.classList.remove('active'));
      optionCards.forEach(c => c.classList.remove('selected'));
      nextBtns.forEach(b => b.disabled = true);
      
      // Restart at step 1
      wizard.querySelector(`.wizard-step[data-step="1"]`).classList.add('active');
      selections = { sportExp: '', windExp: '', objective: '', groupSize: '' };
    });
  }
}

// ==========================================
// CATALOG FILTERING & DETAIL MODAL (material.html)
// ==========================================
function initCatalog() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const products = document.querySelectorAll('.product-card');
  const modalOverlay = document.getElementById('product-modal');
  
  if (products.length === 0) return;

  // Filter Catalog
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active class
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      products.forEach(product => {
        const category = product.getAttribute('data-category');
        if (filterVal === 'all' || category === filterVal) {
          product.style.display = 'flex';
        } else {
          product.style.display = 'none';
        }
      });
    });
  });

  // Modal Details
  const detailBtns = document.querySelectorAll('.btn-view-details');
  const modalClose = document.querySelector('.modal-close');

  const productsDb = {
    'fone-strike': {
      title: 'F-One Strike V4 Wing',
      subtitle: 'El ala definitiva de Wingfoil para velocidad y freeride',
      desc: 'El F-One Strike es el referente en rendimiento. Ofrece una tracción impresionante, estabilidad direccional impecable y una ligereza en los brazos que reduce el cansancio sustancialmente en tus sesiones del pantano.',
      specs: 'Material: Matrix-ST, Tallas: 2.5m a 5.5m, Enfoque: Velocidad y saltos.',
      brand: 'F-ONE',
      img: 'img/chico-ala.png'
    },
    'fone-rocket': {
      title: 'F-One Rocket Wing ASC',
      subtitle: 'Tabla de alta resistencia y vuelo rápido',
      desc: 'La tabla Rocket Wing ASC es la más recomendada para nuestra escuela. Es extremadamente estable en el agua estática del pantano de Ullibarri, ofreciendo un despegue fácil gracias a su línea de rocker optimizada.',
      specs: 'Volumen: 90L a 120L, Construcción: ASC ligera/rígida, Enfoque: Freeride/Iniciación.',
      brand: 'F-ONE',
      img: 'img/chica-rodillas.png'
    },
    'fone-phantom': {
      title: 'F-One Phantom Carbon Foil',
      subtitle: 'Hydrofoil de carbono para planeos infinitos',
      desc: 'El Phantom es un foil increíblemente ágil que te permite planear con brisas suaves. Proporciona una velocidad de despegue muy baja, permitiéndote levantar la tabla con vientos flojos de verano en Álava.',
      specs: 'Área: 1480cm², Mástil: Carbono 75cm, Conexión: Placa F-One.',
      brand: 'F-ONE',
      img: 'img/chica_304.png'
    },
    'manera-halo': {
      title: 'Manera Halo Harness',
      subtitle: 'Arnés ergonómico y ultra-ligero para largas sesiones',
      desc: 'El arnés Halo revoluciona la navegación de wingfoil reduciendo la carga de tracción del ala sobre tus brazos. Su estructura repartida evita puntos de presión incómodos, brindando libertad total en el torso.',
      specs: 'Tallas: S a XL, Material: Compuesto adaptativo, Enganche: Gancho deslizante.',
      brand: 'MANERA',
      img: 'img/chico15.png'
    },
    'manera-seafarer': {
      title: 'Manera Seafarer 4/3mm Wetsuit',
      subtitle: 'Neopreno flexible y de secado rápido',
      desc: 'Diseñado para soportar las aguas frescas del embalse en primavera y otoño. Ofrece un ajuste perfecto y costuras selladas térmicamente para garantizar que la temperatura de tu cuerpo se mantenga óptima.',
      specs: 'Espesor: 4/3 mm, Cremallera: Pecho (Chest zip), Tallas: S a XXL.',
      brand: 'MANERA',
      img: 'img/chica-tierra.png'
    },
    'manera-impact': {
      title: 'Manera Impact Vest',
      subtitle: 'Chaleco de impacto flotante con protección extra',
      desc: 'La seguridad es el pilar de nuestra escuela. Este chaleco proporciona la flotación exigida por ley y protege tu torso ante posibles caídas accidentales contra el foil o la tabla.',
      specs: 'Material: Espuma de célula cerrada NBR, Ajuste: Cremallera lateral.',
      brand: 'MANERA',
      img: 'img/chico_navegando.png'
    }
  };

  detailBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const itemId = btn.getAttribute('data-item');
      const itemData = productsDb[itemId];

      if (itemData) {
        document.getElementById('modal-title').textContent = itemData.title;
        document.getElementById('modal-subtitle').textContent = itemData.subtitle;
        document.getElementById('modal-desc').textContent = itemData.desc;
        document.getElementById('modal-specs').textContent = itemData.specs;
        document.getElementById('modal-brand').textContent = itemData.brand;
        
        const modalImgWrapper = document.getElementById('modal-img-wrapper');
        const modalImg = document.getElementById('modal-img');
        if (modalImgWrapper && modalImg && itemData.img) {
          modalImg.src = itemData.img;
          modalImg.alt = itemData.title;
          modalImgWrapper.style.display = 'block';
        }

        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scroll
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// ==========================================
// CONTACT FORM VALIDATION & MOCK INBOX (contacto.html)
// ==========================================
function initContact() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) {
      showToast('Por favor, rellena todos los campos obligatorios.', 'error');
      return;
    }

    // Reset Form
    contactForm.reset();
    
    // UI Feedback
    showToast('¡Consulta enviada con éxito! Te responderemos lo antes posible.', 'success');
  });
}

// ==========================================
// TOAST NOTIFICATIONS SYSTEM
// ==========================================
function showToast(message, type = 'success') {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  
  if (type === 'error') {
    toast.style.borderLeft = '4px solid #ef4444';
  } else if (type === 'info') {
    toast.style.borderLeft = '4px solid #3b82f6';
  } else {
    toast.style.borderLeft = '4px solid #84cc16';
  }

  toast.innerHTML = `<span>${message}</span>`;
  toastContainer.appendChild(toast);

  // Auto remove
  setTimeout(() => {
    toast.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(() => {
      toast.remove();
      if (toastContainer.childNodes.length === 0) {
        toastContainer.remove();
      }
    }, 300);
  }, 3500);
}

// ==========================================
// DISCIPLINE TABS (Wingfoil / Parawing / Snowkite)
// ==========================================
function initDisciplineTabs() {
  const tabs = document.querySelectorAll('.discipline-tab');
  const panels = document.querySelectorAll('.discipline-panel');
  if (!tabs.length || !panels.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-discipline');

      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      panels.forEach(panel => {
        panel.classList.toggle('active', panel.id === `panel-${target}`);
      });
    });
  });
}

function initDeferredVideo() {
  const video = document.querySelector('video[data-video-src]');
  if (!video) return;

  if (!('IntersectionObserver' in window)) {
    video.src = video.dataset.videoSrc;
    return;
  }

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    video.src = video.dataset.videoSrc;
    observer.disconnect();
  }, { rootMargin: '100px 0px' });

  observer.observe(video);
}

// ==========================================
// COURSE BOOKING & STRIPE MODAL
// ==========================================
function initCourseModal() {
  const modal = document.getElementById('course-modal');
  const closeBtn = document.getElementById('course-modal-close');
  const titleEl = document.getElementById('course-modal-title');
  const priceEl = document.getElementById('course-modal-price');
  const btnStripe = document.getElementById('btn-stripe-pay');
  const btnForm = document.getElementById('btn-form-pay');
  const bookBtns = document.querySelectorAll('.btn-book-course');

  if (!modal) return;

  let currentCourseName = '';
  let currentCoursePrice = '';

  function formatPrice(price) {
    if (!price) return '';
    return price.includes('€') ? price : `${price}€`;
  }

  function openModal(courseName, price) {
    currentCourseName = courseName;
    currentCoursePrice = formatPrice(price);
    if (titleEl) titleEl.textContent = `Curso ${courseName}`;
    if (priceEl) priceEl.textContent = currentCoursePrice;
    modal.classList.add('active');
  }

  function closeModal() {
    modal.classList.remove('active');
  }

  bookBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const courseName = btn.getAttribute('data-course');
      const price = btn.getAttribute('data-price');
      openModal(courseName, price);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Stripe Payment Option
  if (btnStripe) {
    btnStripe.addEventListener('click', () => {
      showToast(`Redirigiendo a pasarela segura de Stripe para el Curso ${currentCourseName}...`, 'info');
      setTimeout(() => {
        alert(`Simulador de Pasarela Stripe:\n\nCurso: ${currentCourseName}\nTotal a pagar: ${currentCoursePrice}\n\n(En producción, aquí el usuario es redirigido a tu Stripe Payment Link oficial).`);
        closeModal();
      }, 800);
    });
  }

  // Pre-book & Pay later Option (Fill Form)
  if (btnForm) {
    btnForm.addEventListener('click', () => {
      closeModal();
      const messageField = document.getElementById('form-message');
      if (messageField) {
        messageField.value = `Hola, estoy interesado en reservar el Curso ${currentCourseName} (${currentCoursePrice}). Por favor confirmadme fechas disponibles.`;
        messageField.focus();
      }
      const contactSec = document.getElementById('contacto');
      if (contactSec) {
        contactSec.scrollIntoView({ behavior: 'smooth' });
      }
      showToast('Hemos preparado el formulario con tu curso seleccionado.', 'success');
    });
  }
}

// ==========================================
// BACKGROUND VIDEO PRELOADER & FLUIDITY
// ==========================================
function initBackgroundVideos() {
  const videos = document.querySelectorAll('video[autoplay]');
  videos.forEach(video => {
    video.preload = 'auto';
    video.load();

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        video.classList.add('video-playing');
      }).catch(error => {
        console.log('Autoplay prevented or video loading in background:', error);
      });
    }
  });
}

// ==========================================
// GDPR COOKIE BANNER & GOOGLE ANALYTICS 4
// ==========================================
function initCookieConsent() {
  const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX'; // Reemplazar con tu ID real de Google Analytics 4
  const banner = document.getElementById('cookie-banner');
  const btnAccept = document.getElementById('btn-accept-cookies');
  const btnReject = document.getElementById('btn-reject-cookies');
  const linkPolicy = document.getElementById('link-cookie-policy');
  const openPolicyFooter = document.getElementById('open-cookie-policy');
  const cookieModal = document.getElementById('cookie-modal');
  const cookieModalClose = document.getElementById('cookie-modal-close');
  const btnResetCookies = document.getElementById('btn-reset-cookies');

  const consent = localStorage.getItem('cookie_consent');

  if (consent === 'accepted') {
    loadGoogleAnalytics(GA_MEASUREMENT_ID);
  } else if (!consent) {
    setTimeout(() => {
      if (banner) banner.classList.add('visible');
    }, 1200);
  }

  if (btnAccept) {
    btnAccept.addEventListener('click', () => {
      localStorage.setItem('cookie_consent', 'accepted');
      if (banner) banner.classList.remove('visible');
      loadGoogleAnalytics(GA_MEASUREMENT_ID);
      if (typeof showToast === 'function') {
        showToast('Preferencia de cookies guardada (Aceptadas)', 'success');
      }
    });
  }

  if (btnReject) {
    btnReject.addEventListener('click', () => {
      localStorage.setItem('cookie_consent', 'rejected');
      if (banner) banner.classList.remove('visible');
      if (typeof showToast === 'function') {
        showToast('Preferencia de cookies guardada (Rechazadas)', 'info');
      }
    });
  }

  function openModal() {
    if (cookieModal) cookieModal.classList.add('active');
  }

  function closeModal() {
    if (cookieModal) cookieModal.classList.remove('active');
  }

  if (linkPolicy) {
    linkPolicy.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  }

  if (openPolicyFooter) {
    openPolicyFooter.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  }

  if (cookieModalClose) {
    cookieModalClose.addEventListener('click', closeModal);
  }

  if (cookieModal) {
    cookieModal.addEventListener('click', (e) => {
      if (e.target === cookieModal) closeModal();
    });
  }

  if (btnResetCookies) {
    btnResetCookies.addEventListener('click', () => {
      localStorage.removeItem('cookie_consent');
      closeModal();
      if (banner) banner.classList.add('visible');
      if (typeof showToast === 'function') {
        showToast('Puedes seleccionar de nuevo tu preferencia.', 'info');
      }
    });
  }
}

function loadGoogleAnalytics(gaId) {
  if (!gaId || gaId === 'G-XXXXXXXXXX' || window.gaLoaded) return;
  window.gaLoaded = true;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', gaId, { anonymize_ip: true });
}


