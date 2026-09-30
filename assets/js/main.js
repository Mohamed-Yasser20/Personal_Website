/* =========================================================================
   Mohamed Yasser — site interactions
   ========================================================================= */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const toast = document.getElementById('toast');

  /* --------------------------- Sticky header --------------------------- */
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------------------------- Mobile nav ----------------------------- */
  let closeTimer = null;

  const setMenu = (open) => {
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('nav-open', open);

    if (open) {
      window.clearTimeout(closeTimer);
      mobileNav.hidden = false;
      requestAnimationFrame(() => mobileNav.classList.add('is-open'));
      const first = mobileNav.querySelector('a');
      if (first) window.setTimeout(() => first.focus({ preventScroll: true }), 260);
    } else {
      mobileNav.classList.remove('is-open');
      closeTimer = window.setTimeout(() => { mobileNav.hidden = true; }, 500);
      navToggle.focus({ preventScroll: true });
    }
  };

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const open = navToggle.getAttribute('aria-expanded') === 'true';
      setMenu(!open);
    });

    mobileNav.addEventListener('click', (e) => {
      if (e.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
      }
    });
  }

  /* --------------------------- Reveal on scroll ------------------------ */
  const revealEls = document.querySelectorAll('[data-reveal], [data-reveal-media]');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* --------------------------- Stat counters --------------------------- */
  const counters = document.querySelectorAll('.count[data-count]');

  const runCounter = (el) => {
    const target = Number(el.dataset.count) || 0;
    if (reduceMotion) { el.textContent = String(target); return; }

    const duration = 1100;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (counters.length) {
    if (!('IntersectionObserver' in window)) {
      counters.forEach(runCounter);
    } else {
      const countObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          runCounter(entry.target);
          obs.unobserve(entry.target);
        });
      }, { threshold: 0.6 });
      counters.forEach((el) => countObserver.observe(el));
    }
  }

  /* --------------------------- Active nav link ------------------------- */
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (sections.length) {
    let ticking = false;

    const updateActive = () => {
      ticking = false;
      const probe = window.scrollY + window.innerHeight * 0.34;
      let current = sections[0].id;
      sections.forEach((section) => {
        if (section.offsetTop <= probe) current = section.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${current}`);
      });
    };

    const requestActiveUpdate = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateActive);
    };

    window.addEventListener('scroll', requestActiveUpdate, { passive: true });
    window.addEventListener('resize', requestActiveUpdate, { passive: true });
    updateActive();
  }

  /* ------------------------------ Toast -------------------------------- */
  let toastTimer = null;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add('is-visible'));
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
      window.setTimeout(() => { toast.hidden = true; }, 320);
    }, 2600);
  };

  /* --------------------------- Copy e-mail ----------------------------- */
  const copyBtn = document.getElementById('copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || '';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied to clipboard');
      } catch {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        try {
          document.execCommand('copy');
          showToast('Email copied to clipboard');
        } catch {
          showToast(email);
        }
        helper.remove();
      }
    });
  }

  /* --------------------------- Contact form ---------------------------- */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  if (form && status) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      status.classList.remove('is-ok', 'is-error');

      if (!form.checkValidity()) {
        status.textContent = 'Please complete every field with a valid email address.';
        status.classList.add('is-error');
        const invalid = form.querySelector(':invalid');
        if (invalid) invalid.focus();
        return;
      }

      const data = new FormData(form);
      const subject = encodeURIComponent(data.get('subject') || 'Portfolio enquiry');
      const body = encodeURIComponent(
        `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`
      );
      const mailto = `mailto:Mohamed.yasser.morsy.22@gmail.com?subject=${subject}&body=${body}`;

      status.innerHTML =
        'This form is front-end only — no message has been sent. ' +
        `<a href="${mailto}">Open your e-mail app to send it</a>, ` +
        'or write to Mohamed.yasser.morsy.22@gmail.com.';
      status.classList.add('is-ok');
    });
  }

  /* ------------------- Close mobile menu on resize --------------------- */
  let lastWidth = window.innerWidth;
  window.addEventListener('resize', () => {
    const crossed = (lastWidth <= 960) !== (window.innerWidth <= 960);
    lastWidth = window.innerWidth;
    if (crossed && navToggle?.getAttribute('aria-expanded') === 'true') setMenu(false);
  }, { passive: true });
})();
