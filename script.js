/* ============================================
   VINTAGE RESTAURANT — Main JavaScript
   ============================================ */

(function () {
  'use strict';

  /* ── Page Navigation ──────────────────────── */
  const pages   = document.querySelectorAll('.page');
  const navLinks = document.querySelectorAll('.nav-link');
  const navbar   = document.getElementById('navbar');

  function showPage(id) {
    // Hide all pages
    pages.forEach(p => p.classList.remove('active'));

    // Activate target page
    const target = document.getElementById(id);
    if (target) {
      target.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    // Update active nav link
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.page === id);
    });

    // Trigger reveal animations on the new page
    setTimeout(triggerReveal, 80);

    // Close mobile menu
    closeMobileMenu();
  }

  // Attach click handlers to all nav links
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const page = link.dataset.page;
      if (page) showPage(page);
    });
  });

  // Also handle btn-group buttons on home hero that are nav-links
  document.querySelectorAll('.btn[data-page]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      showPage(btn.dataset.page);
    });
  });

  /* ── Navbar scroll shadow ─────────────────── */
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  /* ── Mobile menu ──────────────────────────── */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  function closeMobileMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  }

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
      closeMobileMenu();
    }
  });

  /* ── Scroll-reveal animations ─────────────── */
  function triggerReveal() {
    const activePage = document.querySelector('.page.active');
    if (!activePage) return;

    const reveals = activePage.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });

      reveals.forEach(el => {
        el.classList.remove('visible');
        observer.observe(el);
      });
    } else {
      // Fallback: show all
      reveals.forEach(el => el.classList.add('visible'));
    }
  }

  // Staggered reveal for child cards
  function addStaggerDelay() {
    document.querySelectorAll('.specials-grid .special-card').forEach((card, i) => {
      card.style.transitionDelay = `${i * 0.12}s`;
    });
    document.querySelectorAll('.menu-item').forEach((item, i) => {
      item.style.transitionDelay = `${i * 0.05}s`;
    });
  }

  /* ── Gallery lightbox ─────────────────────── */
  const lightbox      = document.getElementById('lightbox');
  const lightboxImg   = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img) {
        lightboxImg.src = img.src.replace(/w=\d+/, 'w=1400');
        lightboxImg.alt = img.alt;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ── Contact form ─────────────────────────── */
  const submitBtn  = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');

  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const fname   = document.getElementById('fname').value.trim();
      const email   = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!fname || !email || !message) {
        shakeButton(submitBtn);
        return;
      }

      // Simulate sending
      submitBtn.textContent = 'Sending…';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.style.display = 'none';
        formSuccess.style.display = 'block';
      }, 1200);
    });
  }

  function shakeButton(el) {
    el.style.animation = 'none';
    el.style.transform = 'translateX(-6px)';
    setTimeout(() => { el.style.transform = 'translateX(6px)'; }, 80);
    setTimeout(() => { el.style.transform = 'translateX(-4px)'; }, 160);
    setTimeout(() => { el.style.transform = 'translateX(4px)'; }, 240);
    setTimeout(() => { el.style.transform = 'translateX(0)'; }, 320);
  }

  /* ── Smooth hover tilt on special cards ───── */
  document.querySelectorAll('.special-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-6px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ── Hero parallax (subtle) ───────────────── */
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const activePage = document.querySelector('.page.active');
      if (activePage && activePage.id === 'home') {
        const scrolled = window.scrollY;
        heroBg.style.transform = `scale(1.04) translateY(${scrolled * 0.25}px)`;
      }
    }, { passive: true });
  }

  /* ── Init ─────────────────────────────────── */
  addStaggerDelay();
  triggerReveal();

  // Re-trigger reveal on scroll within active page
  window.addEventListener('scroll', triggerReveal, { passive: true });

  console.log('🥐 Vintage Restaurant — loaded successfully.');

})();
