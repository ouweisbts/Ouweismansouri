/* Audit SEO externe · ecigplanete.com · vanilla JS, compatible CSP stricte */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Reveal on scroll (only what is below the fold) ---------- */
  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window) || reduceMotion) return;
    var vh = window.innerHeight || doc.clientHeight;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.remove('is-pending');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
    items.forEach(function (el) {
      if (el.getBoundingClientRect().top > vh * 0.98) {
        el.classList.add('is-pending');
        io.observe(el);
      }
    });
    // Safety: never leave content hidden (e.g. after a jump to an anchor).
    window.addEventListener('hashchange', function () {
      items.forEach(function (el) { el.classList.remove('is-pending'); });
    });
  }

  /* ---------- Reading progress ---------- */
  function initProgress() {
    var bar = document.querySelector('.progress');
    if (!bar) return;
    var ticking = false;
    function update() {
      var max = doc.scrollHeight - window.innerHeight;
      var r = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = 'scaleX(' + r.toFixed(4) + ')';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- Table of contents: scrollspy + mobile panel ---------- */
  function initToc() {
    var toc = document.getElementById('sommaire');
    var toggle = document.querySelector('.toc-toggle');
    if (!toc) return;
    var links = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var sections = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);

    function setActive(id) {
      links.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + id;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }
    var spyTicking = false;
    function spy() {
      var line = (window.innerHeight || doc.clientHeight) * 0.3;
      var current = sections.length ? sections[0].id : null;
      sections.forEach(function (sec) { if (sec.getBoundingClientRect().top <= line) current = sec.id; });
      if ((window.innerHeight + window.scrollY) >= doc.scrollHeight - 4 && sections.length) current = sections[sections.length - 1].id;
      if (current) setActive(current);
      spyTicking = false;
    }
    window.addEventListener('scroll', function () {
      if (!spyTicking) { spyTicking = true; window.requestAnimationFrame(spy); }
    }, { passive: true });
    window.addEventListener('resize', spy);
    spy();

    function close(returnFocus) {
      toc.classList.remove('is-open');
      if (toggle) {
        toggle.setAttribute('aria-expanded', 'false');
        if (returnFocus) toggle.focus();
      }
    }
    if (toggle) {
      toggle.addEventListener('click', function () {
        var open = !toc.classList.contains('is-open');
        toc.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open && links[0]) links[0].focus();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && toc.classList.contains('is-open')) close(true);
      });
      document.addEventListener('click', function (e) {
        if (!toc.classList.contains('is-open')) return;
        if (toc.contains(e.target) || toggle.contains(e.target)) return;
        close(false);
      });
      links.forEach(function (a) { a.addEventListener('click', function () { close(false); }); });
    }
  }

  /* ---------- Action plan: filters + sort ---------- */
  function initPlan() {
    var table = document.querySelector('table.plan');
    if (!table) return;
    var tbody = table.tBodies[0];
    var rows = Array.prototype.slice.call(tbody.rows);
    var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-filter]'));
    var count = document.querySelector('.js-count');
    var sortBtn = table.querySelector('.js-sort');
    var th = sortBtn ? sortBtn.closest('th') : null;
    var dir = 'descending';

    rows.forEach(function (r, i) { r.dataset.index = String(i); });

    function applyFilter(f) {
      var n = 0;
      rows.forEach(function (r) {
        var tags = (r.getAttribute('data-tags') || '').split(' ');
        var show = f === 'all' || tags.indexOf(f) !== -1;
        r.hidden = !show;
        if (show) n++;
      });
      if (count) count.textContent = n + (n > 1 ? ' actions affichées' : ' action affichée');
    }
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        chips.forEach(function (o) { o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
        applyFilter(c.getAttribute('data-filter'));
      });
    });

    if (sortBtn && th) {
      sortBtn.addEventListener('click', function () {
        dir = dir === 'descending' ? 'ascending' : 'descending';
        th.setAttribute('aria-sort', dir);
        rows.slice().sort(function (a, b) {
          var d = Number(a.dataset.score) - Number(b.dataset.score);
          if (d === 0) d = Number(b.dataset.index) - Number(a.dataset.index);
          return dir === 'ascending' ? d : -d;
        }).forEach(function (r) { tbody.appendChild(r); });
      });
    }
  }

  /* ---------- Copy buttons ---------- */
  function initCopy() {
    Array.prototype.slice.call(document.querySelectorAll('.copy[data-copy]')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var src = document.getElementById(btn.getAttribute('data-copy'));
        if (!src) return;
        var text = src.textContent;
        function done() {
          btn.textContent = 'Copié';
          btn.setAttribute('data-done', '');
          window.setTimeout(function () { btn.textContent = 'Copier'; btn.removeAttribute('data-done'); }, 1800);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
        } else { fallback(text); done(); }
      });
    });
    function fallback(text) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.className = 'visually-hidden';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) { /* ignore */ }
      document.body.removeChild(ta);
    }
  }

  /* ---------- Print: open every evidence block ---------- */
  function initPrint() {
    var opened = [];
    window.addEventListener('beforeprint', function () {
      opened = [];
      Array.prototype.slice.call(document.querySelectorAll('details:not([open])')).forEach(function (d) {
        d.setAttribute('open', '');
        opened.push(d);
      });
      Array.prototype.slice.call(document.querySelectorAll('.is-pending')).forEach(function (el) { el.classList.remove('is-pending'); });
    });
    window.addEventListener('afterprint', function () {
      opened.forEach(function (d) { d.removeAttribute('open'); });
    });
    Array.prototype.slice.call(document.querySelectorAll('.js-print')).forEach(function (b) {
      b.addEventListener('click', function () { window.print(); });
    });
  }

  function init() {
    initReveal();
    initProgress();
    initToc();
    initPlan();
    initCopy();
    initPrint();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
