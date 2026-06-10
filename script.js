/* ============================================================
   Kirsch & Drechsler – Friedrich-Wolf-Str. 10B
   Landing Page JavaScript
   ============================================================ */

'use strict';

/* ---------- Hero Image Slider ---------- */
(function () {
  const images = document.querySelectorAll('.hero-img');
  const dots   = document.querySelectorAll('.dot');
  let current  = 0;
  let timer;

  function goTo(index) {
    images[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + images.length) % images.length;
    images[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startTimer() {
    timer = setInterval(() => goTo(current + 1), 5000);
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(timer);
      goTo(Number(dot.dataset.index));
      startTimer();
    });
  });

  if (images.length > 1) startTimer();
})();


/* ---------- Mobile Navigation Toggle ---------- */
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav    = document.querySelector('.header-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close on link click
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) {
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();


/* ---------- Apartment Filter Tabs ---------- */
(function () {
  const tabs  = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.apt-card');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;

      // Update active tab
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      // Filter cards
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.type === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });
})();


/* ---------- Grundriss Modal ---------- */
(function () {
  const modal    = document.getElementById('grundriss-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const closeBtn = modal ? modal.querySelector('.modal-close') : null;
  const backdrop = modal ? modal.querySelector('.modal-backdrop') : null;
  if (!modal) return;

  function openModal(imgSrc, title) {
    modalImg.src = imgSrc;
    modalImg.alt = title;
    modalTitle.textContent = title;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    modalImg.src = '';
  }

  document.querySelectorAll('.grundriss-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      openModal(btn.dataset.img, btn.dataset.title);
    });
  });

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
})();


/* ---------- Scroll Reveal ---------- */
(function () {
  const targets = document.querySelectorAll(
    '.fact-item, .feature-card, .apt-card, .lage-item, .gallery-item, .two-col'
  );

  if (!('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('visible'));
    return;
  }

  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(el => observer.observe(el));
})();


/* ---------- Contact Form (Demo) ---------- */
(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const required = form.querySelectorAll('[required]');
    let valid = true;

    required.forEach(field => {
      if (!field.value.trim() || (field.type === 'checkbox' && !field.checked)) {
        field.style.borderColor = '#e53e3e';
        valid = false;
      } else {
        field.style.borderColor = '';
      }
    });

    if (!valid) {
      const firstInvalid = form.querySelector('[required]:invalid, [required][style*="e53e3e"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Success state (Demo – in Produktion: AJAX/Formular-Handler einbinden)
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Anfrage gesendet ✓';
    btn.disabled = true;
    btn.style.background = '#22c55e';
    btn.style.borderColor = '#22c55e';

    setTimeout(() => {
      form.reset();
      btn.textContent = 'Anfrage absenden';
      btn.disabled = false;
      btn.style.background = '';
      btn.style.borderColor = '';
    }, 4000);
  });

  // Live validation reset
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('input', () => {
      field.style.borderColor = '';
    });
  });
})();


/* ---------- Smooth scroll offset for sticky header ---------- */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
