/* ============================================================
   AZAAZ WOODS — Interactive JavaScript
   Features:
     1. Scroll-driven Fluted Wood & Marble Teapoy SVG (0% -> 100%)
     2. Dynamic copyright year
     3. Navbar scroll state & active link highlight
     4. Mobile hamburger menu
     5. Scroll-reveal (AOS)
     6. FAQ accordion & smooth anchor scrolling
   ============================================================ */

(function () {
  'use strict';

  /* ── Dynamic Copyright Year ── */
  const yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ── Helpers ── */
  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }

  function progress(pct, start, end) {
    return clamp((pct - start) / (end - start), 0, 1);
  }

  /* ── 1. Scroll-Driven AZ 152 Nesto Marble (Legs to Top Plate) ── */
  const teapoyWidget = document.getElementById('teapoy-widget');
  const tpShadow     = document.getElementById('tp-shadow');
  const tpLegs       = document.getElementById('tp-legs');
  const tpFrame      = document.getElementById('tp-frame');
  const tpTopPlate   = document.getElementById('tp-top-plate');
  const tpSheen      = document.getElementById('tp-sheen');
  const tpLabel      = document.getElementById('teapoy-label');
  const vein1        = document.getElementById('marble-vein1');
  const vein2        = document.getElementById('marble-vein2');
  const vein3        = document.getElementById('marble-vein3');

  function updateTeapoyOnScroll() {
    if (!teapoyWidget) return;

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const rawPct = maxScroll > 0 ? clamp(window.scrollY / maxScroll, 0, 1) : 0;

    // Mobile pages stack into tall single columns; speed up progress so assembly feels crisp
    const isMobile = window.innerWidth <= 768;
    const pct = isMobile ? clamp(rawPct * 1.45, 0, 1) : rawPct;

    // Stage 1: Table's slotted mahogany legs rise from floor (0% -> 28%)
    const pLegs = progress(pct, 0.0, 0.28);
    if (tpShadow) tpShadow.style.opacity = (0.25 + pLegs * 0.75).toFixed(3);
    if (tpLegs) {
      tpLegs.style.opacity = (0.2 + pLegs * 0.8).toFixed(3);
      tpLegs.style.transform = `translate3d(0, ${((1 - pLegs) * 16).toFixed(1)}px, 0)`;
    }

    // Stage 2: Mahogany perimeter frame & side rails lock onto legs (22% -> 52%)
    const pFrame = progress(pct, 0.22, 0.52);
    if (tpFrame) {
      tpFrame.style.opacity = pFrame.toFixed(3);
      tpFrame.style.transform = `translate3d(0, ${((1 - pFrame) * -14).toFixed(1)}px, 0)`;
    }

    // Stage 3: White Carrara marble top plate lowers into place (46% -> 76%)
    const pTop = progress(pct, 0.46, 0.76);
    if (tpTopPlate) {
      tpTopPlate.style.opacity = pTop.toFixed(3);
      tpTopPlate.style.transform = `translate3d(0, ${((1 - pTop) * -28).toFixed(1)}px, 0)`;
    }

    // Stage 4: Natural marble veins draw across top plate (68% -> 88%)
    const pVein = progress(pct, 0.68, 0.88);
    if (vein1) vein1.style.strokeDashoffset = (160 * (1 - pVein)).toFixed(1);
    if (vein2) vein2.style.strokeDashoffset = (160 * (1 - pVein)).toFixed(1);
    if (vein3) vein3.style.strokeDashoffset = (120 * (1 - pVein)).toFixed(1);

    // Stage 5: Diagonal sheen sweep across top plate (82% -> 98%)
    if (tpSheen) {
      const pSheen = progress(pct, 0.82, 0.98);
      const sheenX = -220 + pSheen * 460;
      tpSheen.setAttribute('x', sheenX.toFixed(1));
    }

    // Keep completed table visible at bottom
    teapoyWidget.style.opacity = '1';

    // Update stage label
    if (tpLabel) {
      if (pct < 0.25) {
        tpLabel.textContent = '01 · Table Legs';
      } else if (pct < 0.50) {
        tpLabel.textContent = '02 · Mahogany Frame';
      } else if (pct < 0.76) {
        tpLabel.textContent = '03 · Marble Top Plate';
      } else if (pct < 0.94) {
        tpLabel.textContent = '04 · Veined Polish';
      } else {
        tpLabel.textContent = 'AZ 152 · Nesto Marble';
      }
    }
  }

  /* ── 2. Navbar scroll & active link ── */
  const navbar     = document.getElementById('navbar');
  const sections   = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-links a[href^="#"]');

  function updateNavbar() {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }

    const navH = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-h'), 10) || 78;
    let currentId = '';

    sections.forEach(function (section) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= navH + 60 && rect.bottom > navH + 60) {
        currentId = section.id;
      }
    });

    navLinkEls.forEach(function (link) {
      link.style.color = link.getAttribute('href') === '#' + currentId
        ? 'var(--mahogany)'
        : '';
    });
  }

  let ticking = false;
  function handleScroll() {
    if (!ticking) {
      requestAnimationFrame(function () {
        updateTeapoyOnScroll();
        updateNavbar();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', updateTeapoyOnScroll, { passive: true });
  updateTeapoyOnScroll();
  updateNavbar();

  /* ── 3. Mobile Hamburger Menu ── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── 4. Scroll-Reveal (AOS) ── */
  const aosItems = document.querySelectorAll('[data-aos]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const siblings = Array.from(entry.target.parentElement.querySelectorAll('[data-aos]'));
          const idx = siblings.indexOf(entry.target);
          entry.target.style.transitionDelay = (idx * 85) + 'ms';
          entry.target.classList.add('aos-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

    aosItems.forEach(function (el) { observer.observe(el); });
  } else {
    aosItems.forEach(function (el) { el.classList.add('aos-visible'); });
  }

  /* ── 5. Hero Slow Zoom ── */
  const heroImg = document.querySelector('.hero-bg-img');
  if (heroImg) {
    requestAnimationFrame(function () {
      setTimeout(function () {
        heroImg.classList.add('zoomed');
      }, 100);
    });
  }

  /* ── 6. FAQ Accordion ── */
  document.querySelectorAll('.faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item   = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-btn').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ── 7. Smooth Anchor Scroll ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = parseInt(getComputedStyle(document.documentElement)
          .getPropertyValue('--nav-h'), 10) || 78;
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ── 8. Marquee Pause on Hover ── */
  const marqueeTrack = document.querySelector('.marquee-track');
  if (marqueeTrack) {
    marqueeTrack.addEventListener('mouseenter', function () {
      marqueeTrack.style.animationPlayState = 'paused';
    });
    marqueeTrack.addEventListener('mouseleave', function () {
      marqueeTrack.style.animationPlayState = 'running';
    });
  }

  /* ── 9. Gallery Lightbox (Click, Zoom, Pan & Swipe) ── */
  const galleryCells = Array.from(document.querySelectorAll('#gallery .gm-cell'));
  const lightbox     = document.getElementById('gallery-lightbox');
  const lbImg        = document.getElementById('lightbox-img');
  const lbStage      = document.getElementById('lightbox-stage');
  const lbCounter    = document.getElementById('lightbox-counter');
  const lbCaption    = document.getElementById('lightbox-caption');
  const lbZoomPct    = document.getElementById('lb-zoom-pct');
  const lbClose      = document.getElementById('lb-close');
  const lbBackdrop   = document.getElementById('lightbox-backdrop');
  const lbPrev       = document.getElementById('lb-prev');
  const lbNext       = document.getElementById('lb-next');
  const lbZoomIn     = document.getElementById('lb-zoom-in');
  const lbZoomOut    = document.getElementById('lb-zoom-out');
  const lbZoomReset  = document.getElementById('lb-zoom-reset');

  if (lightbox && lbImg && lbStage && galleryCells.length > 0) {
    let currentIndex = 0;
    let zoom = 1;
    let panX = 0;
    let panY = 0;

    // Multi-pointer state for pinch-to-zoom, pan, swipe, and double-tap
    const activePointers = new Map();
    let startX = 0;
    let startY = 0;
    let startPanX = 0;
    let startPanY = 0;
    let swipeDeltaX = 0;
    let movedDist = 0;
    let pinchStartDist = 0;
    let pinchStartZoom = 1;
    let lastTapTime = 0;

    function clampPan() {
      if (zoom <= 1) {
        panX = 0;
        panY = 0;
        return;
      }
      const rect = lbImg.getBoundingClientRect();
      const baseW = rect.width / zoom;
      const baseH = rect.height / zoom;
      const maxPanX = Math.max(0, (baseW * zoom - lbStage.clientWidth * 0.7) / 2);
      const maxPanY = Math.max(0, (baseH * zoom - lbStage.clientHeight * 0.7) / 2);
      panX = clamp(panX, -maxPanX, maxPanX);
      panY = clamp(panY, -maxPanY, maxPanY);
    }

    function applyTransform() {
      clampPan();
      lbImg.style.transform = `translate3d(${panX.toFixed(1)}px, ${panY.toFixed(1)}px, 0) scale(${zoom.toFixed(3)})`;
      if (lbZoomPct) lbZoomPct.textContent = Math.round(zoom * 100) + '%';
      lbStage.classList.toggle('is-zoomed', zoom > 1.02);
    }

    function resetZoom() {
      zoom = 1;
      panX = 0;
      panY = 0;
      applyTransform();
    }

    function setZoom(nextZoom) {
      zoom = clamp(nextZoom, 1, 3.5);
      if (zoom <= 1.02) {
        zoom = 1;
        panX = 0;
        panY = 0;
      }
      applyTransform();
    }

    function getPinchDist() {
      const pts = Array.from(activePointers.values());
      if (pts.length < 2) return 0;
      return Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    }

    function renderSlide(index) {
      currentIndex = (index + galleryCells.length) % galleryCells.length;
      const cell = galleryCells[currentIndex];
      const img = cell.querySelector('img');
      const label = cell.querySelector('.gm-label');
      if (img) {
        lbImg.src = img.getAttribute('src');
        lbImg.alt = img.getAttribute('alt') || '';
      }
      if (lbCaption) {
        lbCaption.textContent = label ? label.textContent : (img ? img.alt : '');
      }
      if (lbCounter) {
        lbCounter.textContent = `${currentIndex + 1} / ${galleryCells.length}`;
      }
      resetZoom();
    }

    function openLightbox(index) {
      renderSlide(index);
      lightbox.hidden = false;
      requestAnimationFrame(function () {
        lightbox.classList.add('open');
      });
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      activePointers.clear();
      lightbox.classList.remove('open');
      setTimeout(function () {
        if (!lightbox.classList.contains('open')) {
          lightbox.hidden = true;
        }
      }, 250);
      document.body.style.overflow = '';
      resetZoom();
    }

    galleryCells.forEach(function (cell, idx) {
      cell.setAttribute('tabindex', '0');
      cell.setAttribute('role', 'button');
      cell.addEventListener('click', function () {
        openLightbox(idx);
      });
      cell.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', function () { renderSlide(currentIndex - 1); });
    if (lbNext) lbNext.addEventListener('click', function () { renderSlide(currentIndex + 1); });
    if (lbZoomIn) lbZoomIn.addEventListener('click', function () { setZoom(zoom + 0.5); });
    if (lbZoomOut) lbZoomOut.addEventListener('click', function () { setZoom(zoom - 0.5); });
    if (lbZoomReset) lbZoomReset.addEventListener('click', resetZoom);

    // Mouse wheel zoom
    lbStage.addEventListener('wheel', function (e) {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.25 : -0.25;
      setZoom(zoom + delta);
    }, { passive: false });

    // Unified Pointer Events: 2-finger pinch zoom, 1-finger pan/swipe, & double-tap zoom
    lbStage.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (lbStage.setPointerCapture) {
        try { lbStage.setPointerCapture(e.pointerId); } catch (_) {}
      }

      if (activePointers.size === 1) {
        startX = e.clientX;
        startY = e.clientY;
        startPanX = panX;
        startPanY = panY;
        swipeDeltaX = 0;
        movedDist = 0;
        lbStage.classList.add('is-dragging');
      } else if (activePointers.size === 2) {
        pinchStartDist = getPinchDist();
        pinchStartZoom = zoom;
        swipeDeltaX = 0;
        lbStage.classList.add('is-dragging');
      }
    });

    lbStage.addEventListener('pointermove', function (e) {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2 && pinchStartDist > 0) {
        const dist = getPinchDist();
        setZoom(pinchStartZoom * (dist / pinchStartDist));
        return;
      }

      if (activePointers.size === 1) {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        movedDist = Math.max(movedDist, Math.hypot(dx, dy));

        if (zoom > 1.02) {
          panX = startPanX + dx;
          panY = startPanY + dy;
          applyTransform();
        } else {
          swipeDeltaX = dx;
          lbImg.style.transform = `translate3d(${(dx * 0.35).toFixed(1)}px, 0, 0) scale(1)`;
        }
      }
    });

    function endPointer(e) {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.delete(e.pointerId);

      if (lbStage.hasPointerCapture && lbStage.hasPointerCapture(e.pointerId)) {
        try { lbStage.releasePointerCapture(e.pointerId); } catch (_) {}
      }

      if (activePointers.size === 1) {
        // Transition smoothly from 2-finger pinch back to 1-finger pan
        const remaining = Array.from(activePointers.values())[0];
        startX = remaining.x;
        startY = remaining.y;
        startPanX = panX;
        startPanY = panY;
        pinchStartDist = 0;
        return;
      }

      lbStage.classList.remove('is-dragging');
      pinchStartDist = 0;

      // Double-tap / double-click detection when finger didn't drag
      if (movedDist < 14) {
        const now = Date.now();
        if (now - lastTapTime < 320) {
          setZoom(zoom > 1.05 ? 1 : 2.2);
          lastTapTime = 0;
          swipeDeltaX = 0;
          return;
        }
        lastTapTime = now;
      }

      if (zoom <= 1.02) {
        if (swipeDeltaX < -45) {
          renderSlide(currentIndex + 1);
        } else if (swipeDeltaX > 45) {
          renderSlide(currentIndex - 1);
        } else {
          applyTransform();
        }
      } else {
        applyTransform();
      }
      swipeDeltaX = 0;
    }

    lbStage.addEventListener('pointerup', endPointer);
    lbStage.addEventListener('pointercancel', endPointer);

    // Keyboard navigation when lightbox is open
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') renderSlide(currentIndex - 1);
      else if (e.key === 'ArrowRight') renderSlide(currentIndex + 1);
      else if (e.key === '+' || e.key === '=') setZoom(zoom + 0.5);
      else if (e.key === '-') setZoom(zoom - 0.5);
      else if (e.key === '0') resetZoom();
    });
  }

})();
