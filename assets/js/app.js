/* =========================================================
   شركة نور الحسين لنقل العفش والنجارة - الكويت (99082626)
   Interactive UI, Custom Cursor, & Google Conversion Tracking
   ========================================================= */

(() => {
  'use strict';

  const PHONE_DISPLAY = '99082626';

  /* ---------------------------------------------------------
     1. Google Analytics / Ads / GTM Tracking Helper
  --------------------------------------------------------- */
  function trackEvent(eventName, params = {}) {
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: eventName, ...params });
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params);
      }
    } catch (_) {
      // Fail silently if tracking is blocked
    }
  }

  document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
    link.addEventListener('click', () => {
      const source = link.getAttribute('data-call-cta') || 'tel_link';
      if (typeof window.gtag_report_conversion === 'function') {
        window.gtag_report_conversion(undefined, source);
      } else {
        trackEvent('phone_call_click', { call_location: source, phone_number: PHONE_DISPLAY });
      }
    });
  });

  /* ---------------------------------------------------------
     2. Custom Interactive Cursor & Magnetic Buttons
  --------------------------------------------------------- */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const cursor = document.getElementById('custom-cursor');
  const cursorDot = document.getElementById('custom-cursor-dot');
  const cursorLabel = document.getElementById('custom-cursor-label');

  if (finePointer && !prefersReducedMotion && cursor && cursorDot) {
    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.classList.add('is-visible');
      cursorDot.classList.add('is-visible');
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-visible');
      cursorDot.classList.remove('is-visible');
    });

    window.addEventListener('mousedown', () => cursor.classList.add('is-pressed'));
    window.addEventListener('mouseup', () => cursor.classList.remove('is-pressed'));

    const updateCursorState = (target) => {
      cursor.classList.remove('state-call', 'state-view', 'state-interactive');
      if (cursorLabel) cursorLabel.textContent = '';

      if (!target) return;
      const el = target.closest('[data-cursor], a[href^="tel:"], button, a');
      if (!el) return;

      const mode = el.getAttribute('data-cursor') || (el.matches('a[href^="tel:"]') ? 'call' : 'interactive');
      if (mode === 'call') {
        cursor.classList.add('state-call');
        if (cursorLabel) cursorLabel.textContent = 'اتصل الآن';
      } else if (mode === 'view') {
        cursor.classList.add('state-view');
        if (cursorLabel) cursorLabel.textContent = 'معاينة';
      } else {
        cursor.classList.add('state-interactive');
      }
    };

    document.addEventListener('mouseover', (e) => updateCursorState(e.target), { passive: true });

    const animateCursor = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursor.style.left = `${ringX}px`;
      cursor.style.top = `${ringY}px`;
      requestAnimationFrame(animateCursor);
    };
    requestAnimationFrame(animateCursor);

    // Subtle magnetic pull for primary call buttons
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = (e.clientX - rect.left - rect.width / 2) * 0.14;
        const relY = (e.clientY - rect.top - rect.height / 2) * 0.14;
        btn.style.transform = `translate(${relX}px, ${relY}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ---------------------------------------------------------
     3. Toast Helper & Copy Phone Number
  --------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  const copyPhoneBtn = document.getElementById('copy-phone-btn');
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(PHONE_DISPLAY);
        showToast(`تم نسخ رقم شركة نور الحسين (${PHONE_DISPLAY}) بنجاح`);
      } catch (_) {
        const input = document.createElement('input');
        input.value = PHONE_DISPLAY;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        showToast(`تم نسخ الرقم: ${PHONE_DISPLAY}`);
      }
      trackEvent('phone_number_copied', { phone_number: PHONE_DISPLAY });
    });
  }

  /* ---------------------------------------------------------
     4. Header Scroll State, Progress Bar & Mobile Menu
  --------------------------------------------------------- */
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const scrollTopBtn = document.getElementById('scroll-top-btn');

  function handleScroll() {
    const scrollY = window.scrollY;
    if (header) header.classList.toggle('scrolled', scrollY > 24);
    if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', scrollY > 420);

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });
    mobileDrawer.querySelectorAll('a').forEach((anchor) => {
      anchor.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------------------------------------------------------
     5. Hero Visual Switcher
  --------------------------------------------------------- */
  const heroMainImg = document.getElementById('hero-main-img');
  const heroThumbs = document.querySelectorAll('.hero-thumb');
  if (heroMainImg && heroThumbs.length) {
    heroThumbs.forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const newSrc = thumb.getAttribute('data-hero-src');
        const newAlt = thumb.getAttribute('data-hero-alt');
        if (!newSrc) return;

        heroThumbs.forEach((btn) => btn.classList.remove('active'));
        thumb.classList.add('active');

        heroMainImg.style.opacity = '0.35';
        setTimeout(() => {
          heroMainImg.src = newSrc;
          heroMainImg.removeAttribute('srcset');
          if (newAlt) heroMainImg.alt = newAlt;
          heroMainImg.style.opacity = '1';
        }, 140);
      });
    });
  }

  /* ---------------------------------------------------------
     6. Interactive Call Intent Builder
  --------------------------------------------------------- */
  const serviceChips = document.querySelectorAll('#intent-service-chips .intent-chip');
  const areaChips = document.querySelectorAll('#intent-area-chips .intent-chip');
  const summaryText = document.getElementById('intent-summary-text');

  let selectedService = 'نقل عفش شقة أو منزل متكامل';
  let selectedArea = 'حولي والسالمية';

  function updateIntentSummary() {
    if (summaryText) {
      summaryText.textContent = `${selectedService} — منطقة ${selectedArea}`;
    }
    trackEvent('intent_builder_update', {
      selected_service: selectedService,
      selected_area: selectedArea
    });
  }

  serviceChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      serviceChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      selectedService = chip.getAttribute('data-service') || selectedService;
      updateIntentSummary();
    });
  });

  areaChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      areaChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      selectedArea = chip.getAttribute('data-area') || selectedArea;
      updateIntentSummary();
    });
  });

  /* ---------------------------------------------------------
     7. Services Tab Switcher
  --------------------------------------------------------- */
  const serviceTabs = document.querySelectorAll('.service-tab');
  const servicePanels = document.querySelectorAll('.service-panel');

  serviceTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      serviceTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      servicePanels.forEach((panel) => {
        const match = panel.id === `panel-${target}`;
        panel.hidden = !match;
        panel.classList.toggle('active', match);
      });
      trackEvent('service_tab_view', { tab_name: target });
    });
  });

  /* ---------------------------------------------------------
     8. Gallery Filter & Lightbox Modal
  --------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      galleryItems.forEach((item) => {
        const match = filter === 'all' || item.getAttribute('data-category') === filter;
        item.hidden = !match;
      });
      trackEvent('gallery_filter', { filter_category: filter });
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  let activeLightboxIndex = 0;

  function visibleGalleryItems() {
    return galleryItems.filter((item) => !item.hidden);
  }

  function openLightbox(index) {
    const items = visibleGalleryItems();
    if (!lightbox || !items.length) return;
    activeLightboxIndex = (index + items.length) % items.length;
    const item = items[activeLightboxIndex];
    const img = item.querySelector('img');
    const caption = item.querySelector('figcaption');

    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = caption ? caption.textContent : img.alt;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    trackEvent('lightbox_open', { image_alt: img.alt });
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const visible = visibleGalleryItems();
      const idx = visible.indexOf(item);
      if (idx !== -1) openLightbox(idx);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => openLightbox(activeLightboxIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => openLightbox(activeLightboxIndex + 1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(activeLightboxIndex + 1);
    if (e.key === 'ArrowRight') openLightbox(activeLightboxIndex - 1);
  });

  /* ---------------------------------------------------------
     9. Kuwait Governorates Coverage Hub
  --------------------------------------------------------- */
  const GOV_DATA = {
    hawalli: {
      name: 'نقل عفش ونجار في محافظة حولي',
      desc: 'نغطي جميع مناطق محافظة حولي بشاحنات نقل عفش مغلقة ونجارين متخصصين في فك وتركيب غرف النوم والمطابخ وإيكيا.',
      districts: ['حولي', 'السالمية', 'الجابرية', 'سلوى', 'الرميثية', 'بيان', 'مشرف', 'الشعب', 'ميدان حولي', 'البدع', 'حطين', 'الزهراء', 'السلام', 'الشهداء', 'الصديق']
    },
    capital: {
      name: 'نقل عفش ونجار في محافظة العاصمة',
      desc: 'خدمات نقل الأثاث السكني والمكتبي والتغليف الكامل وفك وتركيب الدواليب في جميع مناطق العاصمة الكويت.',
      districts: ['مدينة الكويت', 'شرق', 'المرقاب', 'دسمان', 'الدسمة', 'المنصورية', 'العديلية', 'الفيحاء', 'الشامية', 'كيفان', 'الخالدية', 'قرطبة', 'السرة', 'الروضة', 'اليرموك', 'الشويخ', 'الصليبيخات', 'الدعية', 'بنيد القار']
    },
    farwaniya: {
      name: 'نقل عفش ونجار في محافظة الفروانية',
      desc: 'فريق نور الحسين متواجد لخدمة مناطق الفروانية بخدمات نقل العفش والتغليف بالبابلز والاسترتش ونجارة الأثاث.',
      districts: ['الفروانية', 'خيطان', 'العارضية', 'الفردوس', 'صباح الناصر', 'الأندلس', 'الرقعي', 'الرابية', 'الرحاب', 'إشبيلية', 'عبدالله المبارك', 'جليب الشيوخ', 'العمرية', 'الضجيج']
    },
    ahmadi: {
      name: 'نقل عفش ونجار في محافظة الأحمدي',
      desc: 'شاحنات مغلقة ومجهزة وطاقم نجارة محترف لنقل عفش الفلل والشقق في كافة مناطق محافظة الأحمدي.',
      districts: ['الأحمدي', 'المنقف', 'الفحيحيل', 'أبو حليفة', 'المهبولة', 'الفنطاس', 'العقيلة', 'صباح الأحمد', 'هدية', 'الرقة', 'الظهر', 'جابر العلي', 'الوفرة', 'علي صباح السالم']
    },
    mubarak: {
      name: 'نقل عفش ونجار في محافظة مبارك الكبير',
      desc: 'خدمة متكاملة لنقل العفش وتغليف الكنب والأخشاب وفك وتركيب غرف النوم في مناطق مبارك الكبير.',
      districts: ['مبارك الكبير', 'صباح السالم', 'القرين', 'العدان', 'القصور', 'المسيلة', 'أبو فطيرة', 'الفنيطيس', 'المسايل', 'صبحان']
    },
    jahra: {
      name: 'نقل عفش ونجار في محافظة الجهراء',
      desc: 'نصل إلى جميع مناطق الجهراء بشاحنات مبطنة ونجارين مهرة لفك وتركيب جميع أنواع الأثاث والغرف.',
      districts: ['الجهراء', 'سعد العبدالله', 'القصر', 'النعيم', 'الواحة', 'النسيم', 'العيون', 'تيماء', 'المطلاع', 'كبد', 'الصبية']
    }
  };

  const govBtns = document.querySelectorAll('#gov-tabs .gov-btn');
  const govName = document.getElementById('gov-name');
  const govDesc = document.getElementById('gov-desc');
  const govDistricts = document.getElementById('gov-districts');

  function renderGovernorate(key) {
    const info = GOV_DATA[key];
    if (!info) return;
    if (govName) govName.textContent = info.name;
    if (govDesc) govDesc.textContent = info.desc;
    if (govDistricts) {
      govDistricts.innerHTML = info.districts
        .map((d) => `<span class="district-pill">${d}</span>`)
        .join('');
    }
  }

  govBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-gov');
      govBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderGovernorate(key);
      trackEvent('gov_area_view', { governorate: key });
    });
  });
  renderGovernorate('hawalli');

  /* ---------------------------------------------------------
     10. FAQ Accordion
  --------------------------------------------------------- */
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((el) => {
        el.classList.remove('open');
        const q = el.querySelector('.faq-question');
        if (q) q.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------------------------------------------------------
     11. Scroll Reveal Observer & Footer Year
  --------------------------------------------------------- */
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
