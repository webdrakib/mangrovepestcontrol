/**
 * ম্যাঙ্গ্রোভ পেস্ট কন্ট্রোল — main.js (V3)
 * Vanilla JS only | No jQuery | No external libraries
 * ────────────────────────────────────────────────────
 */


/* ============================================================
   MODULE: Scroll Progress Bar
   ============================================================ */
(function initScrollProgress() {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  bar.setAttribute('role', 'progressbar');
  bar.setAttribute('aria-label', 'পেজ স্ক্রোল অগ্রগতি');
  bar.setAttribute('aria-valuemin', '0');
  bar.setAttribute('aria-valuemax', '100');
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct  = docH > 0 ? (window.scrollY / docH) * 100 : 0;
    bar.style.width = pct.toFixed(1) + '%';
    bar.setAttribute('aria-valuenow', Math.round(pct));
  }, { passive: true });
})();


/* ============================================================
   MODULE: Sticky Nav — shadow on scroll
   ============================================================ */
(function initNavScroll() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });
})();


/* ============================================================
   MODULE: Hamburger / Mobile Menu Toggle
   ============================================================ */
(function initMobileMenu() {
  const btn  = document.getElementById('hamburger-btn');
  const menu = document.getElementById('mobile-menu');
  const nav  = document.getElementById('main-nav');
  if (!btn || !menu) return;

  const openMenu = () => {
    btn.classList.add('open');
    menu.classList.add('open');
    menu.setAttribute('aria-hidden', 'false');
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-label', 'মেনু বন্ধ করুন');
  };
  const closeMenu = () => {
    btn.classList.remove('open');
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'মেনু খুলুন');
  };

  btn.addEventListener('click', () => {
    menu.classList.contains('open') ? closeMenu() : openMenu();
  });

  // Close on link tap
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (nav && !nav.contains(e.target) && !menu.contains(e.target)) closeMenu();
  });
})();


/* ============================================================
   MODULE: Dark Mode Toggle
   ============================================================ */
(function initThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  const toggleMobile = document.getElementById('theme-toggle-mobile');
  
  if (!toggle) return;

  const setTheme = (theme) => {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  };

  const getTheme = () => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  // Initialize
  setTheme(getTheme());

  // Toggle handlers
  const handleToggle = () => {
    const current = document.body.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  };

  toggle.addEventListener('click', handleToggle);
  if (toggleMobile) toggleMobile.addEventListener('click', handleToggle);

  // Listen for system preference changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });
})();


/* ============================================================
   MODULE: Smooth Scroll for anchor links
   ============================================================ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const navH = document.getElementById('main-nav')?.offsetHeight || 70;
      window.scrollTo({ top: target.offsetTop - navH - 8, behavior: 'smooth' });
    });
  });
})();


/* ============================================================
   MODULE: Active nav link — scroll spy
   ============================================================ */
(function initScrollSpy() {
  const sections = document.querySelectorAll('section[id], main[id]');
  const links    = document.querySelectorAll('.nav-link[href^="#"]');
  if (!sections.length || !links.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-60px 0px -55% 0px', threshold: 0 });

  sections.forEach(s => io.observe(s));
})();


/* ============================================================
   MODULE: Scroll Reveal (IntersectionObserver)
   Adds `.visible` to any element with class `.reveal`
   ============================================================ */
(function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => io.observe(el));
})();


/* ============================================================
   MODULE: Back to Top button
   ============================================================ */
(function initBackToTop() {
  const btn = document.createElement('button');
  btn.id   = 'back-to-top';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'উপরে ফিরুন');
  btn.innerHTML = '<i class="fa-solid fa-chevron-up" aria-hidden="true"></i>';
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();


/* ============================================================
   MODULE: Quote Form — Validation & Submit (Phase 2)
   ============================================================ */
(function initQuoteForm() {
  const form    = document.getElementById('quote-form');
  const success = document.getElementById('quote-success');
  if (!form) return;

  const rules = {
    'q-name':    { required: true, minLen: 2,  errId: 'err-name',    msg: 'অনুগ্রহ করে আপনার পুরো নাম লিখুন (কমপক্ষে ২ অক্ষর)।' },
    'q-phone':   { required: true, pattern: /^(\+8801|8801|01)[3-9]\d{8}$/, errId: 'err-phone', msg: 'সঠিক বাংলাদেশি নম্বর দিন (যেমন: 01XXXXXXXXX)।' },
    'q-service': { required: true, errId: 'err-service', msg: 'অনুগ্রহ করে সেবার ধরন বেছে নিন।' },
  };

  function setError(id, msg) {
    const inp = document.getElementById(id);
    const err = document.getElementById(rules[id]?.errId);
    inp?.classList.add('is-error');
    if (err) err.textContent = msg;
  }
  function clearError(id) {
    const inp = document.getElementById(id);
    const err = document.getElementById(rules[id]?.errId);
    inp?.classList.remove('is-error');
    if (err) err.textContent = '';
  }
  function validate(id) {
    const r   = rules[id]; if (!r) return true;
    const val = document.getElementById(id)?.value.trim() || '';
    if (r.required && !val)                    { setError(id, r.msg); return false; }
    if (r.minLen  && val.length < r.minLen)    { setError(id, r.msg); return false; }
    if (r.pattern && !r.pattern.test(val))     { setError(id, r.msg); return false; }
    clearError(id); return true;
  }

  // Live validation
  Object.keys(rules).forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('blur',  () => validate(id));
    el.addEventListener('input', () => { if (el.classList.contains('is-error')) validate(id); });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = Object.keys(rules).map(validate).every(Boolean);
    if (!ok) return;

    const btn = form.querySelector('[type="submit"]');
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-2"></i> পাঠানো হচ্ছে…';
    btn.disabled  = true;

    // Swap to success (replace with fetch('/api/quote') in Laravel phase)
    setTimeout(() => {
      form.classList.add('hidden');
      success.classList.remove('hidden');
    }, 900);
  });
})();


/* ============================================================
   MODULE: Animated Number Counter (Phase 3)
   Counts up from 0 → target when scrolled into view
   ============================================================ */
(function initCounters() {
  const cards = document.querySelectorAll('.stat-card[data-animate="true"]');
  if (!cards.length) return;

  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  function animateCounter(el) {
    const numEl   = el.querySelector('.stat-num');
    if (!numEl) return;
    const target  = parseFloat(numEl.dataset.target);
    const suffix  = numEl.dataset.suffix || '';
    const isFloat = target % 1 !== 0;
    const dur     = 1800;
    const start   = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / dur, 1);
      const eased    = easeOut(progress);
      const current  = target * eased;
      numEl.textContent = (isFloat ? current.toFixed(1) : Math.floor(current).toLocaleString('bn-BD')) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  cards.forEach(c => io.observe(c));
})();


/* ============================================================
   MODULE: Service Slider — Vanilla JS (Phase 3)
   Touch/swipe + prev/next buttons + dot indicators
   ============================================================ */
(function initServiceSlider() {
  const track     = document.getElementById('service-slider-track');
  const prevBtn   = document.getElementById('slider-prev');
  const nextBtn   = document.getElementById('slider-next');
  const dotsWrap  = document.getElementById('slider-dots');
  if (!track || !prevBtn || !nextBtn) return;

  const slides    = Array.from(track.querySelectorAll('.service-slide'));
  const total     = slides.length;
  let current     = 0;
  let startX      = 0;
  let isDragging  = false;
  let dragOffsetX = 0;

  /* ── Responsive: how many slides visible ── */
  function visibleCount() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640)  return 2;
    return 1;
  }

  function slideWidth() {
    const outer = track.parentElement;
    const vis   = visibleCount();
    const gap   = 24;
    return (outer.offsetWidth - gap * (vis - 1)) / vis;
  }

  function setDimensions() {
    const sw  = slideWidth();
    const gap = 24;
    slides.forEach(s => { s.style.width = sw + 'px'; });
    track.style.width = (sw * total + gap * (total - 1)) + 'px';
  }

  function maxIndex() { return Math.max(0, total - visibleCount()); }

  function goTo(index, animate = true) {
    current = Math.max(0, Math.min(index, maxIndex()));
    const sw     = slideWidth();
    const gap    = 24;
    const offset = current * (sw + gap);

    track.style.transition = animate ? 'transform 0.45s cubic-bezier(0.25,1,0.5,1)' : 'none';
    track.style.transform  = `translateX(-${offset}px)`;

    prevBtn.disabled = current === 0;
    nextBtn.disabled = current >= maxIndex();

    // Update dots
    dotsWrap.querySelectorAll('.slider-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
      d.setAttribute('aria-selected', i === current ? 'true' : 'false');
    });
  }

  /* ── Build dots ── */
  function buildDots() {
    dotsWrap.innerHTML = '';
    Array.from({ length: total }).forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type      = 'button';
      dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `স্লাইড ${i + 1} দেখুন`);
      dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
  }

  /* ── Auto Play ── */
  let autoPlayInterval;

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayInterval = setInterval(() => {
      goTo(current >= maxIndex() ? 0 : current + 1);
    }, 4000);
  }

  function stopAutoPlay() {
    if (autoPlayInterval) clearInterval(autoPlayInterval);
  }

  /* ── Init ── */
  function init() {
    setDimensions();
    buildDots();
    goTo(0, false);
    startAutoPlay();
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  /* ── Keyboard navigation ── */
  track.setAttribute('tabindex', '0');
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  { e.preventDefault(); goTo(current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); }
  });

  /* ── Touch/Mouse drag ── */
  function onDragStart(x) { startX = x; isDragging = true; dragOffsetX = 0; stopAutoPlay(); }
  function onDragMove(x) {
    if (!isDragging) return;
    dragOffsetX = startX - x;
  }
  function onDragEnd() {
    if (!isDragging) return;
    isDragging = false;
    if (Math.abs(dragOffsetX) > 50) {
      dragOffsetX > 0 ? goTo(current + 1) : goTo(current - 1);
    } else {
      goTo(current); // snap back
    }
    dragOffsetX = 0;
    startAutoPlay();
  }

  // Touch events
  track.addEventListener('touchstart', (e) => onDragStart(e.touches[0].clientX), { passive: true });
  track.addEventListener('touchmove',  (e) => onDragMove(e.touches[0].clientX),  { passive: true });
  track.addEventListener('touchend',   onDragEnd);

  // Mouse drag events
  track.addEventListener('mousedown',  (e) => { e.preventDefault(); onDragStart(e.clientX); });
  window.addEventListener('mousemove', (e) => { if (isDragging) onDragMove(e.clientX); });
  window.addEventListener('mouseup',   onDragEnd);

  // Pause on hover
  track.parentElement.addEventListener('mouseenter', stopAutoPlay);
  track.parentElement.addEventListener('mouseleave', () => { if (!isDragging) startAutoPlay(); });

  /* ── Recalculate on resize ── */
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      setDimensions();
      goTo(Math.min(current, maxIndex()), false);
    }, 150);
  });

  init();
})();


/* ============================================================
   MODULE: Footer Year (Phase 4)
   ============================================================ */
(function initFooterYear() {
  const el = document.getElementById('footer-year');
  if (!el) return;
  const year = new Date().getFullYear();
  // Convert to Bengali numerals
  const toBengali = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  el.textContent = toBengali(year);
})();


/* ============================================================
   MODULE: Lightbox Gallery
   ============================================================ */
(function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbWrap = document.getElementById('lightbox-img-wrap');
  const lbLoader = document.getElementById('lightbox-loader');
  const btnClose = document.getElementById('lightbox-close');
  const btnPrev = document.getElementById('lightbox-prev');
  const btnNext = document.getElementById('lightbox-next');
  const btnFullscreen = document.getElementById('lightbox-fullscreen');
  
  if (!lightbox) return;

  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  if (!galleryItems.length) return;

  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    updateLightboxContent();
    lightbox.classList.remove('hidden');
    // small delay to allow display:block to apply before opacity transition
    requestAnimationFrame(() => {
      lightbox.classList.remove('opacity-0');
      lightbox.classList.add('opacity-100');
      lbWrap.classList.remove('scale-95');
      lbWrap.classList.add('scale-100');
      
      // Auto start fullscreen
      if (!document.fullscreenElement) {
        lightbox.requestFullscreen().catch(err => {
          console.warn(`Error attempting to enable fullscreen: ${err.message}`);
        });
        if (btnFullscreen) {
          btnFullscreen.querySelector('i').classList.replace('fa-expand', 'fa-compress');
        }
      }
    });
    document.body.style.overflow = 'hidden'; // prevent background scrolling
  }

  function closeLightbox() {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
      if (btnFullscreen) {
        btnFullscreen.querySelector('i').classList.replace('fa-compress', 'fa-expand');
      }
    }

    lightbox.classList.remove('opacity-100');
    lightbox.classList.add('opacity-0');
    lbWrap.classList.remove('scale-100');
    lbWrap.classList.add('scale-95');
    
    setTimeout(() => {
      lightbox.classList.add('hidden');
      document.body.style.overflow = '';
      lbImg.src = ''; // Clear image
    }, 300);
  }

  function updateLightboxContent() {
    const item = galleryItems[currentIndex];
    const img = item.querySelector('img');
    const titleSpan = item.querySelector('.gallery-overlay span');
    
    // Get higher quality image if using unsplash
    let src = img.getAttribute('src');
    if (src.includes('unsplash.com')) {
      src = src.replace('w=400', 'w=1200'); // request larger image
    }
    
    lbLoader.classList.remove('hidden');
    lbImg.style.opacity = '0';
    
    lbImg.onload = () => {
      lbLoader.classList.add('hidden');
      lbImg.style.opacity = '1';
    };
    
    lbImg.src = src;
    lbImg.alt = img.getAttribute('alt') || '';
    lbCaption.textContent = titleSpan ? titleSpan.textContent : (img.getAttribute('alt') || '');

    // Update buttons state
    btnPrev.style.opacity = currentIndex === 0 ? '0.5' : '1';
    btnPrev.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
    
    btnNext.style.opacity = currentIndex === galleryItems.length - 1 ? '0.5' : '1';
    btnNext.style.pointerEvents = currentIndex === galleryItems.length - 1 ? 'none' : 'auto';
  }

  function nextImage(e) {
    if (e) e.stopPropagation();
    if (currentIndex < galleryItems.length - 1) {
      currentIndex++;
      updateLightboxContent();
    }
  }

  function prevImage(e) {
    if (e) e.stopPropagation();
    if (currentIndex > 0) {
      currentIndex--;
      updateLightboxContent();
    }
  }

  function toggleFullscreen(e) {
    if (e) e.stopPropagation();
    if (!document.fullscreenElement) {
      lightbox.requestFullscreen().catch(err => {
        console.warn(`Error attempting to enable fullscreen: ${err.message}`);
      });
      btnFullscreen.querySelector('i').classList.replace('fa-expand', 'fa-compress');
    } else {
      document.exitFullscreen();
      btnFullscreen.querySelector('i').classList.replace('fa-compress', 'fa-expand');
    }
  }

  // Event Listeners
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
  });

  btnClose.addEventListener('click', closeLightbox);
  btnNext.addEventListener('click', nextImage);
  btnPrev.addEventListener('click', prevImage);
  if (btnFullscreen) btnFullscreen.addEventListener('click', toggleFullscreen);

  // Close on background click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.closest('.relative.w-full.max-w-5xl') === null || e.target.id === 'lightbox') {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('hidden')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  });
})();


/* ============================================================
   MODULE: Re-run ScrollReveal for Phase 4 elements
   (The initScrollReveal IIFE already handles all .reveal els,
    but we call it again after DOM is fully painted for safety)
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const newEls = document.querySelectorAll('.reveal:not(.visible)');
  if (!newEls.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  newEls.forEach(el => io.observe(el));
});
