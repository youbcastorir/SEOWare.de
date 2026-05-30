/**
 * SEOWare.de – Main JavaScript
 * Navigation · Counters · Scroll Reveal · Contact Form
 */

'use strict';

/* =============================================
   NAVIGATION: sticky + mobile toggle
============================================= */
(function initNav() {
  const nav = document.querySelector('.nav-wrapper');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');

  // Sticky nav on scroll
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu toggle
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen);
    });

    // Close on nav link click
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (links && links.classList.contains('open') && !nav.contains(e.target)) {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();

/* =============================================
   COUNTER ANIMATION: hero stats
============================================= */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  if (!counters.length) return;

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const duration = 2000;

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.target);
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.round(easeOut(progress) * target);
      el.textContent = value.toLocaleString('de-DE');
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // Trigger when hero is visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counters.forEach(animateCounter);
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });

  const hero = document.querySelector('.hero-stats');
  if (hero) observer.observe(hero);
})();

/* =============================================
   SCROLL REVEAL: fade up on scroll
============================================= */
(function initReveal() {
  // Add reveal class to target elements
  const targets = [
    '.service-card',
    '.benefit-item',
    '.case-card',
    '.price-card',
    '.about-content > *',
  ];

  targets.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* =============================================
   CONTACT FORM: validation + submission
============================================= */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form || !success) return;

  const showError = (input, msg) => {
    input.style.borderColor = '#FF4757';
    input.style.boxShadow = '0 0 0 3px rgba(255,71,87,.12)';
    let err = input.parentElement.querySelector('.field-error');
    if (!err) {
      err = document.createElement('p');
      err.className = 'field-error';
      err.style.cssText = 'color:#FF4757;font-size:0.78rem;margin-top:4px;';
      input.parentElement.appendChild(err);
    }
    err.textContent = msg;
  };

  const clearError = (input) => {
    input.style.borderColor = '';
    input.style.boxShadow = '';
    const err = input.parentElement.querySelector('.field-error');
    if (err) err.remove();
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const website = form.querySelector('#website');

    clearError(name); clearError(email);

    if (!name.value.trim()) {
      showError(name, 'Bitte geben Sie Ihren Namen ein.');
      valid = false;
    }
    if (!email.value.trim()) {
      showError(email, 'Bitte geben Sie Ihre E-Mail-Adresse ein.');
      valid = false;
    } else if (!validateEmail(email.value)) {
      showError(email, 'Bitte geben Sie eine gültige E-Mail-Adresse ein.');
      valid = false;
    }
    if (website && website.value && !website.value.startsWith('http')) {
      website.value = 'https://' + website.value;
    }

    if (!valid) return;

    // Simulate submission (frontend only)
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Wird gesendet...';
    btn.disabled = true;

    setTimeout(() => {
      form.hidden = true;
      success.hidden = false;
      success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 1200);
  });

  // Real-time validation clear
  form.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('input', () => clearError(input));
  });
})();

/* =============================================
   SMOOTH ANCHOR SCROLL with offset
============================================= */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const navHeight = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* =============================================
   ACTIVE NAV LINK on scroll
============================================= */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = '#' + entry.target.id;
        navLinks.forEach(link => {
          link.style.fontWeight = link.getAttribute('href') === id ? '700' : '';
        });
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });

  sections.forEach(s => observer.observe(s));
})();

/* =============================================
   PERFORMANCE: lazy-load non-critical elements
============================================= */
(function initPerf() {
  // Preload fonts if browser supports
  if ('connection' in navigator && navigator.connection.saveData) return;
})();
