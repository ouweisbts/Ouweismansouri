/* Le Sésame, au 131 : interactions de la page.
   Sans bibliothèque : en-tête, menu mobile, horaires en direct, carte, plan, apparitions. */
(() => {
  'use strict';
  const d = document;
  const root = d.documentElement;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  root.classList.add('js');

  /* ---------- En-tête : fond plein dès qu'on défile ---------- */
  const hd = $('[data-hd]');
  const onScroll = () => hd.classList.toggle('is-solid', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menu mobile (dialog natif : clavier gardé, Échap ferme) ---------- */
  const menu = $('#menu');
  const openBtn = $('[data-menu-open]');
  if (menu && openBtn && typeof menu.showModal === 'function') {
    openBtn.setAttribute('aria-expanded', 'false');
    openBtn.addEventListener('click', () => {
      menu.showModal();
      openBtn.setAttribute('aria-expanded', 'true');
      root.classList.add('is-locked');
    });
    menu.addEventListener('close', () => {
      openBtn.setAttribute('aria-expanded', 'false');
      root.classList.remove('is-locked');
    });
    $('[data-menu-close]', menu).addEventListener('click', () => menu.close());
    // Fermer d'abord, puis aller à la section : la page est alors de nouveau défilable.
    $$('.menu__nav a', menu).forEach((a) => a.addEventListener('click', (e) => {
      const target = d.querySelector(a.hash);
      if (!target) return;
      e.preventDefault();
      menu.close();
      window.requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' });
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        history.pushState(null, '', a.hash);
      });
    }));
  }

  /* ---------- Horaires en direct (heure de Paris) ---------- */
  // Minutes depuis minuit. 0 = dimanche.
  const NOON = [660, 870];
  const EVENING = [1080, 1440];
  const HOURS = {
    0: [EVENING],
    1: [NOON, EVENING],
    2: [NOON, EVENING],
    3: [NOON, EVENING],
    4: [NOON, EVENING],
    5: [[840, 1440]],
    6: [NOON, EVENING],
  };
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const NBSP = ' ';
  const fmt = (m) => {
    if (m >= 1440) return 'minuit';
    const h = Math.floor(m / 60);
    const mm = m % 60;
    return h + 'h' + (mm ? String(mm).padStart(2, '0') : '');
  };
  const parisNow = () => {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Paris', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
    }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    return { day: DAYS.indexOf(get('weekday')), min: (Number(get('hour')) % 24) * 60 + Number(get('minute')) };
  };
  const state = () => {
    const { day, min } = parisNow();
    const today = HOURS[day];
    const cur = today.find(([a, b]) => min >= a && min < b);
    if (cur) return { day, open: true, soon: cur[1] - min <= 30, until: cur[1] };
    const later = today.find(([a]) => a > min);
    if (later) return { day, open: false, next: later[0], when: '' };
    return { day, open: false, next: HOURS[(day + 1) % 7][0][0], when: 'demain ' };
  };
  const render = () => {
    const s = state();
    const text = s.open
      ? (s.soon ? 'Ferme bientôt, à ' + fmt(s.until) : 'Ouvert jusqu’à ' + fmt(s.until))
      : 'Fermé, ouvre ' + s.when + 'à ' + fmt(s.next);
    $$('[data-status]').forEach((el) => {
      el.hidden = false;
      el.classList.toggle('is-open', s.open && !s.soon);
      el.classList.toggle('is-soon', s.open && s.soon);
      $('[data-status-text]', el).textContent = text;
    });
    const today = $('[data-today]');
    if (today) {
      const ranges = HOURS[s.day].map(([a, b]) => fmt(a) + ' à ' + fmt(b)).join(' et ');
      today.textContent = 'Aujourd’hui' + NBSP + ': ' + ranges;
    }
    $$('[data-day]').forEach((tr) => {
      const on = Number(tr.dataset.day) === s.day;
      tr.classList.toggle('is-today', on);
      let badge = $('.today', tr);
      if (on && !badge) {
        badge = d.createElement('span');
        badge.className = 'today';
        badge.textContent = 'Aujourd’hui';
        $('th', tr).append(' ', badge);
      } else if (!on && badge) {
        badge.remove();
      }
    });
    const grill = $('[data-grill]');
    if (grill) grill.textContent = s.open ? 'Le grill est chaud.' : 'Le grill rallume ' + s.when + 'à ' + fmt(s.next) + '.';
  };
  try {
    render();
    window.setInterval(render, 60000);
  } catch (e) {
    /* Navigateur sans fuseau horaire : les horaires écrits dans la page suffisent. */
  }

  /* ---------- Carte : catégorie en cours surlignée ---------- */
  const cats = $('[data-cats]');
  if (cats && 'IntersectionObserver' in window) {
    const list = $('.cats__list', cats);
    const links = $$('a', cats);
    const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const sections = [...byId.keys()].map((id) => d.getElementById(id)).filter(Boolean);
    let current = '';
    const setActive = (id) => {
      if (id === current) return;
      current = id;
      links.forEach((a) => a.removeAttribute('aria-current'));
      const a = byId.get(id);
      if (!a) return;
      a.setAttribute('aria-current', 'true');
      const lr = list.getBoundingClientRect();
      const ar = a.getBoundingClientRect();
      const left = list.scrollLeft + (ar.left - lr.left) - (lr.width - ar.width) / 2;
      list.scrollTo({ left, behavior: reduce.matches ? 'auto' : 'smooth' });
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach((s) => io.observe(s));
  }

  /* ---------- Apparitions au défilement ---------- */
  const reveals = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Plan Google : chargé seulement après accord ---------- */
  const map = $('[data-map]');
  const mapBtn = map && $('[data-map-load]', map);
  if (mapBtn) {
    mapBtn.addEventListener('click', () => {
      const f = d.createElement('iframe');
      f.title = 'Plan d’accès au Sésame, 131 rue de la République à Vaulx-en-Velin';
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.src = 'https://www.google.com/maps?q=131+rue+de+la+R%C3%A9publique,+69120+Vaulx-en-Velin&hl=fr&z=16&output=embed';
      map.appendChild(f);
      map.classList.add('is-live');
      f.focus();
    });
  }

  /* ---------- Barre d'action sur téléphone, après l'accueil ---------- */
  const bar = $('[data-bar]');
  const hero = $('.hero');
  if (bar && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => bar.classList.toggle('is-on', !e.isIntersecting), { threshold: 0.05 }).observe(hero);
  }
})();
