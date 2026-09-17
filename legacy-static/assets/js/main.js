/* ==========================================================================
   Aditya Electro Infra — site behaviour
   Vanilla JS, no dependencies. Safe to load with `defer` on every page.
   Mirrors the interaction set of the Vighanaharta reference build:
   sticky header, mobile dropdown, scroll progress, back-to-top,
   number counters, scroll reveal, project filters.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var $  = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };

  /* ---------- 1. Mobile navigation (max-height dropdown) ---------- */
  function initNav() {
    var toggle = $('.nav-toggle');
    var menu   = $('.mobile-menu');
    if (!toggle || !menu) return;

    function setOpen(open) {
      menu.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    $$('a', menu).forEach(function (link) {
      link.addEventListener('click', function () { setOpen(false); });
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024) setOpen(false);
    });
  }

  /* ---------- 2. Sticky header shadow (>50px, as in the reference) ---------- */
  function initHeader() {
    var header = $('.site-header');
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 50);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- 3. Scroll progress bar ---------- */
  function initProgress() {
    var bar = $('.scroll-progress');
    if (!bar) return;
    var onScroll = function () {
      var h = doc.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? (window.scrollY / h) * 100 : 0;
      bar.style.width = pct + '%';
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
  }

  /* ---------- 4. Back to top ---------- */
  function initBackToTop() {
    var btn = $('.fab-top');
    if (!btn) return;
    var onScroll = function () {
      btn.classList.toggle('show', window.scrollY > 400);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 5. Mark the current page in the menu ---------- */
  function initActiveLink() {
    var here = location.pathname.split('/').pop() || 'index.html';
    $$('.menu a, .mobile-menu a.m-link').forEach(function (link) {
      var target = (link.getAttribute('href') || '').split('/').pop();
      if (target === here) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  /* ---------- 6. Scroll reveal ---------- */
  function initReveal() {
    var items = $$('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = parseInt(el.getAttribute('data-delay') || '0', 10);
        setTimeout(function () { el.classList.add('in'); }, delay);
        io.unobserve(el);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    items.forEach(function (el) {
      // Stagger siblings inside the same grid for a smoother cascade.
      var group = el.parentElement;
      var sibs  = group ? $$('.reveal', group) : [];
      if (sibs.length > 1 && !el.hasAttribute('data-delay')) {
        el.setAttribute('data-delay', String(Math.min(sibs.indexOf(el), 5) * 80));
      }
      io.observe(el);
    });
  }

  /* ---------- 7. Animated counters ---------- */
  function initCounters() {
    var nums = $$('[data-count]');
    if (!nums.length) return;

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function run(el) {
      var target = parseFloat(el.getAttribute('data-count'));
      if (isNaN(target)) return;
      if (reduce) { el.textContent = String(target); return; }

      var dur = 1600;
      var start = null;
      function frame(ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);          // ease-out cubic
        el.textContent = String(Math.floor(target * eased));
        if (p < 1) requestAnimationFrame(frame);
        else el.textContent = String(target);
      }
      requestAnimationFrame(frame);
    }

    if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        run(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    nums.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 8. Client logo marquee ----------
     Duplicates the track once so the -50% keyframe loops seamlessly. */
  function initMarquee() {
    $$('.marquee-track').forEach(function (track) {
      if (track.getAttribute('data-cloned') === 'true') return;
      track.innerHTML += track.innerHTML;
      track.setAttribute('data-cloned', 'true');
    });
  }

  /* ---------- 9. Project filter chips ---------- */
  function initFilter() {
    var chips = $$('.chip[data-filter]');
    var items = $$('[data-category]');
    if (!chips.length || !items.length) return;

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var want = chip.getAttribute('data-filter');
        chips.forEach(function (c) { c.classList.toggle('is-active', c === chip); });
        items.forEach(function (item) {
          var cats = (item.getAttribute('data-category') || '').split(/\s+/);
          var show = want === 'all' || cats.indexOf(want) !== -1;
          item.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ---------- 10. Enquiry form ----------
     This is a STATIC site, so there is no server to post to.
     The reference build posts to /api/contact and sends via Resend; that
     needs a Next.js server. Pick one of these instead:
       a) Point the form at a service such as Formspree / Web3Forms
          (set the form's `action` and delete this handler), or
       b) keep this handler, which opens the visitor's mail client.
     -------------------------------------------------------------- */
  function initForm() {
    var form = $('#enquiry-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      var data = new FormData(form);
      var get  = function (k) { return (data.get(k) || '').toString().trim(); };

      var lines = [
        'Name: '    + get('name'),
        'Company: ' + get('company'),
        'Email: '   + get('email'),
        'Phone: '   + get('phone'),
        'Service: ' + get('service'),
        '',
        get('message')
      ];

      // TODO: replace with the real company enquiry inbox.
      var to      = form.getAttribute('data-mailto') || 'info@adityaelectroinfra.com';
      var subject = 'Website enquiry — ' + (get('service') || 'General');
      var href    = 'mailto:' + to +
                    '?subject=' + encodeURIComponent(subject) +
                    '&body='    + encodeURIComponent(lines.join('\n'));

      window.location.href = href;

      var msg = $('#form-msg');
      if (msg) {
        msg.textContent = 'Thanks, ' + (get('name') || 'there') + '. Your mail app is opening with the enquiry ready to send — we reply within one working day.';
        msg.classList.add('show');
      }
      form.reset();
    });
  }

  /* ---------- 11. Footer year ---------- */
  function initYear() {
    $$('[data-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* ---------- boot ---------- */
  function init() {
    initNav();
    initHeader();
    initProgress();
    initBackToTop();
    initActiveLink();
    initReveal();
    initCounters();
    initMarquee();
    initFilter();
    initForm();
    initYear();
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
