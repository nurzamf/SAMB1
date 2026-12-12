/* ==========================================================================
   SAMB Corporate Website — Shared Vanilla JavaScript (ES6+)
   Handles: Navigation Dropdowns, Mobile Drawer, Hero Slides, FAQ Accordion,
            Site Search, JDN SPLaSK Accessibility Controls, Language Switcher,
            and Client-Side Form Validation.
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Dropdown Navigation (Desktop Accessible Menu)
     ------------------------------------------------------------------------ */
  function initDropdowns() {
    const navItems = document.querySelectorAll('.nav-item[data-dropdown]');
    if (!navItems.length) return;

    function closeAll(except) {
      navItems.forEach((item) => {
        if (item !== except) {
          item.classList.remove('is-open');
          const btn = item.querySelector('.nav-trigger');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    navItems.forEach((item) => {
      const trigger = item.querySelector('.nav-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', (event) => {
        event.stopPropagation();
        const isOpen = item.classList.contains('is-open');
        closeAll(item);
        if (!isOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        } else {
          item.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
        }
      });

      item.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          closeAll(null);
          trigger.focus();
        }
      });
    });

    document.addEventListener('click', () => closeAll(null));
  }

  /* 2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    const toggleBtn = document.querySelector('[data-mobile-open]');
    const closeBtn = document.querySelector('[data-mobile-close]');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggleBtn || !closeBtn || !drawer) return;

    function openDrawer() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      toggleBtn.focus();
    }

    toggleBtn.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', closeDrawer);

    drawer.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeDrawer();
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  /* 3. Hero Interactive 3-Tab Switcher
     ------------------------------------------------------------------------ */
  function initHeroSlides() {
    const tabs = document.querySelectorAll('.hero-tab[data-slide]');
    const images = document.querySelectorAll('.hero__slide-img[data-slide-img]');
    const headlineEl = document.getElementById('hero-headline');
    const subtitleEl = document.getElementById('hero-subtitle');
    if (!tabs.length || !images.length || !headlineEl || !subtitleEl) return;

    const slidesData = {
      bm: [
        {
          headline: 'Bekalan Air Bersih,<br>Masa Depan Lestari Melaka.',
          subtitle:
            'Komitmen berterusan Syarikat Air Melaka Berhad dalam memastikan pengurusan sumber air yang cekap, berkualiti, dan berdaya harap untuk seluruh rakyat Melaka.'
        },
        {
          headline: 'Perkhidmatan Digital,<br>Lebih Pantas &amp; Telus.',
          subtitle:
            'Semak penyata bil, laksana bayaran e-Bil secara atas talian, dan pantau status bekalan air di seluruh negeri Melaka pada bila-bila masa.'
        },
        {
          headline: 'Kelestarian Sumber,<br>Untuk Generasi Akan Datang.',
          subtitle:
            'Pemeliharaan kawasan tadahan, kecekapan loji rawatan air dan kawalan kadar air tidak terhasil bagi menjamin bekalan berterusan.'
        }
      ],
      en: [
        {
          headline: 'Clean Water Supply,<br>Sustainable Future for Melaka.',
          subtitle:
            'Syarikat Air Melaka Berhad’s continuous commitment to ensuring efficient, high-quality, and reliable water resource management for all citizens of Melaka.'
        },
        {
          headline: 'Digital Water Services,<br>Faster &amp; Transparent.',
          subtitle:
            'Check statements, pay water bills via e-Billing, and track water supply restoration updates across Melaka anytime.'
        },
        {
          headline: 'Resource Sustainability,<br>For Future Generations.',
          subtitle:
            'Protecting catchment areas, optimizing treatment plant efficiency, and reducing non-revenue water for long-term resilience.'
        }
      ]
    };

    const SLIDE_DURATION = 6000;
    let activeIndex = 0;
    let timerId = null;

    function selectSlide(index) {
      activeIndex = index;
      const lang = localStorage.getItem('samb_lang') === 'en' ? 'en' : 'bm';
      const content = slidesData[lang][index] || slidesData.bm[0];

      tabs.forEach((tab, idx) => {
        const selected = idx === index;
        tab.classList.remove('is-active');
        tab.setAttribute('aria-selected', selected ? 'true' : 'false');
        if (selected) {
          // Force reflow so the CSS timer bar restarts cleanly from 0%
          void tab.offsetWidth;
          tab.classList.add('is-active');
        }
      });

      images.forEach((img, idx) => {
        img.classList.toggle('is-active', idx === index);
      });

      headlineEl.innerHTML = content.headline;
      subtitleEl.textContent = content.subtitle;

      if (timerId) {
        window.clearTimeout(timerId);
      }
      timerId = window.setTimeout(() => {
        const nextIndex = (activeIndex + 1) % tabs.length;
        selectSlide(nextIndex);
      }, SLIDE_DURATION);
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const idx = Number(tab.getAttribute('data-slide'));
        if (!Number.isNaN(idx)) {
          selectSlide(idx);
        }
      });
    });

    document.addEventListener('samb:langchange', () => {
      selectSlide(activeIndex);
    });

    selectSlide(0);
  }

  /* 3b. Sticky Header on Scroll (Switches to White Header & Colored Logo)
     ------------------------------------------------------------------------ */
  function initStickyHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    function updateStickyState() {
      const scrolled = window.scrollY > 60;
      header.classList.toggle('is-scrolled', scrolled);
    }

    updateStickyState();
    window.addEventListener('scroll', updateStickyState, { passive: true });
  }

  /* 4. FAQ Accordion (Accessible Toggle)
     ------------------------------------------------------------------------ */
  function initFaqAccordion() {
    const triggers = document.querySelectorAll('.faq-trigger[aria-controls]');
    if (!triggers.length) return;

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;

        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
        panel.hidden = isExpanded;
      });
    });
  }

  /* 5. Site Search Modal (Carian)
     ------------------------------------------------------------------------ */
  function initSearchModal() {
    const openBtns = document.querySelectorAll('[data-open-search]');
    const modal = document.getElementById('search-modal');
    const closeBtn = modal ? modal.querySelector('[data-modal-close]') : null;
    const input = modal ? modal.querySelector('#site-search-input') : null;
    const resultsBox = modal ? modal.querySelector('#site-search-results') : null;

    if (!modal || !openBtns.length || !input || !resultsBox) return;

    const searchIndex = [
      {
        title: 'Pembayaran Bil & Semakan Bil Air',
        desc: 'Semakan penyata bil air bulanan serta saluran pembayaran JomPAY, Maybank2U, CIMB & Bank Islam.',
        url: 'perkhidmatan.html#bil'
      },
      {
        title: 'Kadar Tarif Air Negeri Melaka',
        desc: 'Jadual kadar tarif bekalan air domestik, komersial dan industri di Negeri Melaka.',
        url: 'perkhidmatan.html#tarif-air'
      },
      {
        title: 'Permohonan Bekalan Air Baru, Penyambungan Semula & Ujian Meter',
        desc: 'Permohonan sambungan meter baru, penyambungan semula, pemotongan bekalan dan ujian meter.',
        url: 'perkhidmatan.html#bekalan-baru'
      },
      {
        title: 'Senarai Tukang Paip & Piagam Pelanggan',
        desc: 'Senarai tukang paip berdaftar SPAN serta komitmen masa perkhidmatan Piagam Pelanggan SAMB.',
        url: 'perkhidmatan.html#tukang-paip'
      },
      {
        title: 'Info Gangguan Bekalan Air Melaka',
        desc: 'Jadual penyelenggaraan berjadual dan status pemulihan bekalan air mengikut daerah.',
        url: 'perkhidmatan.html#gangguan'
      },
      {
        title: 'Aduan Awam & Kecemasan Talian 15800',
        desc: 'Laporkan paip pecah, kebocoran meter, tekanan rendah atau kualiti air 24 jam.',
        url: 'aduan-awam.html'
      },
      {
        title: 'Berita & Pengumuman, Buletin, Galeri & Video',
        desc: 'Kenyataan media, pelarasan tarif TSM, buletin korporat, galeri foto dan video SAMB.',
        url: 'berita-pengumuman.html'
      },
      {
        title: 'Tentang SAMB: Latar Belakang, Visi & Misi, Carta Organisasi & Pengurusan',
        desc: 'Sejarah pengkorporatan 1 Julai 2006, carta organisasi, barisan pengurusan dan polisi SAMB.',
        url: 'profil-korporat.html'
      },
      {
        title: 'Tender / Sebut Harga & Kerjaya di SAMB',
        desc: 'Senarai perolehan tender kontraktor berdaftar dan maklumat kerjaya SAMB.',
        url: 'profil-korporat.html#tender'
      },
      {
        title: 'Integriti: Whistleblowing, Polisi Anti Rasuah, Kod Etika & Borang',
        desc: 'Aduan Integriti, Polisi Anti Rasuah (OACP/SACP), Kod Etika Rakan Niaga, Pekeliling dan Galeri Integriti.',
        url: 'integriti.html'
      },
      {
        title: 'Hubungi Kami & Peta Laman',
        desc: 'Alamat Wisma Air Jalan Hang Tuah, waktu operasi kaunter daerah dan peta laman rasmi.',
        url: 'hubungi-kami.html'
      },
      {
        title: 'Soalan Lazim (FAQ) Pelanggan',
        desc: 'Jawapan pantas mengenai bil, permohonan bekalan baru, pertukaran nama dan aduan.',
        url: 'pelanggan.html#soalan-lazim'
      }
    ];

    function renderResults(query) {
      const q = query.trim().toLowerCase();
      const filtered = q
        ? searchIndex.filter(
            (item) =>
              item.title.toLowerCase().includes(q) ||
              item.desc.toLowerCase().includes(q)
          )
        : searchIndex.slice(0, 5);

      if (!filtered.length) {
        resultsBox.innerHTML =
          '<p class="form-notice">Tiada padanan ditemui. Sila cuba kata kunci lain seperti <strong>bil</strong>, <strong>gangguan</strong>, <strong>aduan</strong> atau <strong>tarif</strong>.</p>';
        return;
      }

      resultsBox.innerHTML = filtered
        .map(
          (item) =>
            `<a class="search-result-item" href="${item.url}"><strong>${item.title}</strong><span>${item.desc}</span></a>`
        )
        .join('');
    }

    function openModal() {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      renderResults(input.value || '');
      input.focus();
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }

    openBtns.forEach((btn) => btn.addEventListener('click', openModal));
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });

    modal.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeModal();
    });

    input.addEventListener('input', () => renderResults(input.value));
  }

  /* 6. W3C Accessibility Tools Popout Panel (Bilingual BM / EN, Zero-Scroll)
     ------------------------------------------------------------------------ */
  function initAccessibilityTools() {
    const openBtns = document.querySelectorAll('[data-open-a11y]');
    const modal = document.getElementById('a11y-modal');
    if (!modal || !openBtns.length) return;

    modal.classList.add('modal-backdrop--a11y');

    const STORAGE_KEY = 'samb_w3c_a11y_v2';
    const DEFAULT_STATE = {
      invert: false,
      monochrome: false,
      darkContrast: false,
      lightContrast: false,
      lowSaturation: false,
      highSaturation: false,
      highlightLinks: false,
      highlightHeadings: false,
      contentScale: 100,
      fontSize: 100,
      lineHeight: 100,
      letterSpacing: 100
    };

    const COPY = {
      en: {
        title: 'Accessibility Tools',
        resetLabel: 'Reset all accessibility settings',
        closeLabel: 'Close accessibility tools',
        invert: 'Invert colors',
        monochrome: 'Monochrome',
        darkContrast: 'Dark contrast',
        lightContrast: 'Light contrast',
        lowSaturation: 'Low saturation',
        highSaturation: 'High saturation',
        highlightLinks: 'Highlight links',
        highlightHeadings: 'Highlight headings',
        contentScale: 'Content scaling',
        fontSize: 'Font size',
        lineHeight: 'Line height',
        letterSpacing: 'Letter spacing',
        decrease: 'Decrease',
        increase: 'Increase',
        footerBrand: 'SAMB Portal',
        footerStd: 'W3C Web Accessibility (WCAG 2.2 AA)'
      },
      bm: {
        title: 'Alat Kebolehcapaian',
        resetLabel: 'Set semula semua tetapan kebolehcapaian',
        closeLabel: 'Tutup alat kebolehcapaian',
        invert: 'Songsang warna',
        monochrome: 'Monokrom',
        darkContrast: 'Kontras gelap',
        lightContrast: 'Kontras cerah',
        lowSaturation: 'Ketepuan rendah',
        highSaturation: 'Ketepuan tinggi',
        highlightLinks: 'Serlahkan pautan',
        highlightHeadings: 'Serlahkan tajuk',
        contentScale: 'Skala kandungan',
        fontSize: 'Saiz fon',
        lineHeight: 'Tinggi baris',
        letterSpacing: 'Jarak huruf',
        decrease: 'Kurangkan',
        increase: 'Tambahkan',
        footerBrand: 'Portal SAMB',
        footerStd: 'Kebolehcapaian Web W3C (WCAG 2.2 AA)'
      }
    };

    const SLIDER_SPECS = [
      { key: 'contentScale', min: 80, max: 130, step: 10 },
      { key: 'fontSize', min: 80, max: 140, step: 10 },
      { key: 'lineHeight', min: 80, max: 150, step: 10 },
      { key: 'letterSpacing', min: 80, max: 150, step: 10 }
    ];

    const TOGGLE_SPECS = [
      {
        key: 'invert',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 3a9 9 0 0 0 0 18V3z" fill="currentColor" stroke="none"></path></svg>'
      },
      {
        key: 'monochrome',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 3v18M8 5l4 4M6 9l6 6M6 14l6 6" stroke-linecap="round"></path></svg>'
      },
      {
        key: 'darkContrast',
        icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646z"></path></svg>'
      },
      {
        key: 'lightContrast',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path></svg>'
      },
      {
        key: 'lowSaturation',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M4.2 16a9 9 0 0 0 15.6 0H4.2z" fill="currentColor" stroke="none"></path></svg>'
      },
      {
        key: 'highSaturation',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M3.5 9a9 9 0 1 0 17 0H3.5z" fill="currentColor" stroke="none"></path></svg>'
      },
      {
        key: 'highlightLinks',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>'
      },
      {
        key: 'highlightHeadings',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"></rect><path d="M7 9v6M11 9v6M7 12h4M15 10l1.5-1v6"></path></svg>'
      }
    ];

    let state = { ...DEFAULT_STATE };
    try {
      const savedRaw = localStorage.getItem(STORAGE_KEY);
      if (savedRaw) {
        state = { ...DEFAULT_STATE, ...JSON.parse(savedRaw) };
      }
    } catch (_err) {
      state = { ...DEFAULT_STATE };
    }

    function getLang() {
      return localStorage.getItem('samb_lang') === 'en' ? 'en' : 'bm';
    }

    function renderPanel() {
      const lang = getLang();
      const t = COPY[lang];

      const tilesMarkup = TOGGLE_SPECS.map(
        (item) => `
          <button type="button" class="a11y-tile" data-a11y-feature="${item.key}" aria-pressed="${state[item.key] ? 'true' : 'false'}">
            ${item.icon}
            <span>${t[item.key]}</span>
          </button>
        `
      ).join('');

      const slidersMarkup = SLIDER_SPECS.map((spec) => {
        const val = Number(state[spec.key]) || 100;
        const pct = ((val - spec.min) / (spec.max - spec.min)) * 100;
        return `
          <div class="a11y-slider-row">
            <label for="a11y-range-${spec.key}" class="a11y-slider-label">${t[spec.key]}</label>
            <input
              id="a11y-range-${spec.key}"
              type="range"
              class="a11y-range"
              min="${spec.min}"
              max="${spec.max}"
              step="${spec.step}"
              value="${val}"
              data-a11y-slider="${spec.key}"
              style="--slider-pct: ${pct}%;"
              aria-label="${t[spec.key]}"
            >
            <span class="a11y-slider-val" data-a11y-val="${spec.key}">${val}%</span>
            <button type="button" class="a11y-step-btn" data-a11y-step="${spec.key}" data-dir="-1" aria-label="${t.decrease} ${t[spec.key]}">&minus;</button>
            <button type="button" class="a11y-step-btn" data-a11y-step="${spec.key}" data-dir="1" aria-label="${t.increase} ${t[spec.key]}">+</button>
          </div>
        `;
      }).join('');

      modal.innerHTML = `
        <div class="a11y-panel" role="document">
          <div class="a11y-panel__head">
            <h2 id="a11y-modal-title" class="a11y-panel__title">${t.title}</h2>
            <div class="a11y-panel__head-actions">
              <button type="button" class="a11y-reset-icon-btn" data-a11y-reset-all aria-label="${t.resetLabel}" title="${t.resetLabel}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path>
                  <path d="M3 3v5h5"></path>
                </svg>
              </button>
              <button type="button" class="a11y-close-circle" data-modal-close aria-label="${t.closeLabel}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>

          <div class="a11y-panel__grid">${tilesMarkup}</div>
          <div class="a11y-sliders">${slidersMarkup}</div>

          <div class="a11y-panel__footer">
            <span class="a11y-panel__brand">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B63F6" stroke-width="2" aria-hidden="true">
                <circle cx="12" cy="5" r="2"></circle>
                <path d="M9 9h6l-1 6 3 6M9 9l-1 6-3 6"></path>
              </svg>
              <span>${t.footerBrand}</span>
            </span>
            <span class="a11y-panel__std">${t.footerStd}</span>
          </div>
        </div>
      `;

      bindPanelEvents();
    }

    function applyState() {
      const root = document.documentElement;

      root.style.setProperty('--a11y-invert', state.invert ? '1' : '0');
      root.style.setProperty('--a11y-grayscale', state.monochrome ? '1' : '0');

      let sat = 1;
      if (state.lowSaturation) sat = 0.45;
      if (state.highSaturation) sat = 1.9;
      root.style.setProperty('--a11y-saturate', String(sat));

      let contrastVal = 1;
      let brightnessVal = 1;
      if (state.darkContrast) {
        contrastVal = 1.12;
        brightnessVal = 0.96;
      } else if (state.lightContrast) {
        contrastVal = 1.15;
        brightnessVal = 1.04;
      }
      root.style.setProperty('--a11y-contrast', String(contrastVal));
      root.style.setProperty('--a11y-brightness', String(brightnessVal));

      root.classList.toggle('a11y-dark-contrast', Boolean(state.darkContrast));
      root.classList.toggle('a11y-light-contrast', Boolean(state.lightContrast));
      root.classList.toggle('a11y-highlight-links', Boolean(state.highlightLinks));
      root.classList.toggle('a11y-highlight-headings', Boolean(state.highlightHeadings));

      root.style.setProperty('--a11y-content-scale', String((state.contentScale || 100) / 100));
      root.style.setProperty('--a11y-scale', String((state.fontSize || 100) / 100));
      root.style.setProperty('--a11y-line-height', String((state.lineHeight || 100) / 100));

      const spacingEm = (((state.letterSpacing || 100) - 100) * 0.002).toFixed(4);
      root.style.setProperty('--a11y-letter-spacing', `${spacingEm}em`);

      modal.querySelectorAll('[data-a11y-feature]').forEach((btn) => {
        const key = btn.getAttribute('data-a11y-feature');
        if (key) {
          btn.setAttribute('aria-pressed', state[key] ? 'true' : 'false');
        }
      });

      SLIDER_SPECS.forEach((spec) => {
        const val = Number(state[spec.key]) || 100;
        const pct = ((val - spec.min) / (spec.max - spec.min)) * 100;
        const rangeEl = modal.querySelector(`[data-a11y-slider="${spec.key}"]`);
        const valEl = modal.querySelector(`[data-a11y-val="${spec.key}"]`);
        if (rangeEl) {
          rangeEl.value = String(val);
          rangeEl.style.setProperty('--slider-pct', `${pct}%`);
        }
        if (valEl) {
          valEl.textContent = `${val}%`;
        }
      });

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (_err) {
        // Ignore storage quota errors in restricted browsers
      }
    }

    function openModal() {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      const closeBtn = modal.querySelector('[data-modal-close]');
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }

    function bindPanelEvents() {
      const closeBtn = modal.querySelector('[data-modal-close]');
      const resetAllBtn = modal.querySelector('[data-a11y-reset-all]');

      if (closeBtn) closeBtn.addEventListener('click', closeModal);

      if (resetAllBtn) {
        resetAllBtn.addEventListener('click', () => {
          state = { ...DEFAULT_STATE };
          applyState();
        });
      }

      modal.querySelectorAll('[data-a11y-feature]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.getAttribute('data-a11y-feature');
          if (!key) return;
          const next = !state[key];
          state[key] = next;

          if (key === 'darkContrast' && next) state.lightContrast = false;
          if (key === 'lightContrast' && next) state.darkContrast = false;
          if (key === 'monochrome' && next) {
            state.lowSaturation = false;
            state.highSaturation = false;
          }
          if (key === 'lowSaturation' && next) {
            state.highSaturation = false;
            state.monochrome = false;
          }
          if (key === 'highSaturation' && next) {
            state.lowSaturation = false;
            state.monochrome = false;
          }

          applyState();
        });
      });

      modal.querySelectorAll('[data-a11y-slider]').forEach((rangeEl) => {
        rangeEl.addEventListener('input', () => {
          const key = rangeEl.getAttribute('data-a11y-slider');
          if (!key) return;
          state[key] = Number(rangeEl.value);
          applyState();
        });
      });

      modal.querySelectorAll('[data-a11y-step]').forEach((stepBtn) => {
        stepBtn.addEventListener('click', () => {
          const key = stepBtn.getAttribute('data-a11y-step');
          const dir = Number(stepBtn.getAttribute('data-dir') || 0);
          const spec = SLIDER_SPECS.find((s) => s.key === key);
          if (!spec || !dir) return;
          const current = Number(state[key]) || 100;
          state[key] = Math.min(spec.max, Math.max(spec.min, current + dir * spec.step));
          applyState();
        });
      });
    }

    renderPanel();
    applyState();

    openBtns.forEach((btn) => btn.addEventListener('click', openModal));
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
    modal.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeModal();
    });
    document.addEventListener('samb:langchange', () => {
      const wasOpen = modal.classList.contains('is-open');
      renderPanel();
      applyState();
      if (wasOpen) {
        modal.classList.add('is-open');
      }
    });
  }

  /* 7. Bilingual Language Switcher (BM | EN)
     ------------------------------------------------------------------------ */
  function initLanguageSwitcher() {
    const langBtns = document.querySelectorAll('[data-lang]');
    if (!langBtns.length) return;

    const translationsEn = {
      'util.aduan': 'Complaints & Feedback',
      'util.faq': 'FAQ',
      'util.contact': 'Contact Us',
      'util.sitemap': 'Sitemap',
      'util.search': 'Search',
      'nav.corporate': 'Corporate Info',
      'nav.services': 'Services',
      'nav.complaints': 'Complaints',
      'nav.opportunities': 'Opportunities',
      'nav.integrity': 'Integrity',
      'nav.contact': 'Contact Us',
      'nav.staff': 'SAMB Staff',
      'about.eyebrow': 'ABOUT SAMB',
      'about.cta': 'Learn more',
      'services.eyebrow': 'OUR SERVICES',
      'services.cta': 'View all services',
      'news.eyebrow': 'NEWS & ANNOUNCEMENTS',
      'news.cta': 'View all news',
      'faq.eyebrow': 'FREQUENTLY ASKED QUESTIONS',
      'faq.cta': 'View all FAQs'
    };

    const originalBm = {};
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && !(key in originalBm)) {
        originalBm[key] = el.textContent;
      }
    });

    function setLanguage(lang) {
      localStorage.setItem('samb_lang', lang);
      document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'ms');

      langBtns.forEach((btn) => {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
      });

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (!key) return;
        if (lang === 'en' && translationsEn[key]) {
          el.textContent = translationsEn[key];
        } else if (originalBm[key]) {
          el.textContent = originalBm[key];
        }
      });

      document.dispatchEvent(new CustomEvent('samb:langchange', { detail: { lang } }));
    }

    const saved = localStorage.getItem('samb_lang') || 'bm';
    if (saved === 'en') {
      setLanguage('en');
    }

    langBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang') || 'bm';
        setLanguage(lang);
      });
    });
  }

  /* 8. Client-Side Form Validation (Inner Pages Frontend Placeholders)
     ------------------------------------------------------------------------ */
  function initForms() {
    const forms = document.querySelectorAll('form[data-validate-form]');
    if (!forms.length) return;

    forms.forEach((form) => {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        let valid = true;

        const requiredFields = form.querySelectorAll('[required]');
        requiredFields.forEach((field) => {
          const errorId = field.getAttribute('aria-describedby');
          const errorEl = errorId ? document.getElementById(errorId) : null;
          const value = (field.value || '').trim();
          let message = '';

          if (!value) {
            message = 'Ruangan ini wajib diisi.';
          } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            message = 'Sila masukkan alamat e-mel yang sah.';
          } else if (field.name === 'phone' && !/^[0-9+\-\s]{9,15}$/.test(value)) {
            message = 'Sila masukkan nombor telefon yang sah.';
          }

          if (message) {
            valid = false;
            field.setAttribute('aria-invalid', 'true');
            if (errorEl) errorEl.textContent = message;
          } else {
            field.setAttribute('aria-invalid', 'false');
            if (errorEl) errorEl.textContent = '';
          }
        });

        const statusEl = form.querySelector('[data-form-status]');
        if (!statusEl) return;

        if (!valid) {
          statusEl.className = 'form-notice';
          statusEl.innerHTML =
            '<strong>Semakan diperlukan:</strong> Sila lengkapkan semua ruangan bertanda wajib sebelum menghantar.';
          const firstInvalid = form.querySelector('[aria-invalid="true"]');
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        const successText =
          form.getAttribute('data-success-message') ||
          'Permohonan berjaya direkodkan dalam mod pratonton statik. Integrasi pelayan sebenar diperlukan untuk pemprosesan rasmi.';
        statusEl.className = 'form-notice form-notice--success';
        statusEl.textContent = successText;
        form.reset();
      });
    });
  }

  /* Initialize All Modules Safely on DOMContentLoaded
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initDropdowns();
    initMobileDrawer();
    initHeroSlides();
    initStickyHeader();
    initFaqAccordion();
    initSearchModal();
    initAccessibilityTools();
    initLanguageSwitcher();
    initForms();
  });
})();
