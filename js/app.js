/*
  app.js — turns content.js into the page and runs every animation.
  No framework. Works from file:// (double click) and from any static host.

  Map of this file (search for the number, e.g. "3b."):
    1.  Setup: language and small helpers ($, $$, T, esc, rich)
    2.  Renderers: one function per section (renderProjects, renderServices, ...)
    3.  Scroll and resize
    3b. AI in production (Tenshi): the request that runs through 8 steps + OWASP card
    3c. The 3D loop "from zero to production" (drawing lives in loop3d.js)
    4.  Hero: name swap (Fabián Rosales <-> Arcane Coder), code rain, card glow, counters
    5.  Quick view (one-screen CV, shown when the address ends in #cv)
    6.  Boot and events: renderAll() and every addEventListener

  Debugging tip: every section renders from window.CONTENT. In the browser console,
  type CONTENT.projects.items to see the data the page is using.
*/
(function () {
  'use strict';

  var C = window.CONTENT;
  if (!C) return;

  /* ============================== 1. Setup ============================== */

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var params = new URLSearchParams(location.search);
  var LANG_KEY = 'portfolio-lang-v2'; /* v2: English became the default, so earlier saved choices start over */
  var urlLang = (params.get('lang') || '').toLowerCase();
  if (urlLang !== 'es' && urlLang !== 'en') urlLang = '';

  /* Language: ?lang= wins, then the visitor's saved choice, then English. */
  var lang = (function () {
    if (urlLang) return urlLang;
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === 'es' || saved === 'en') return saved;
    } catch (e) { /* storage can be blocked on file:// — fall through */ }
    return 'en';
  })();

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* t(): a text is a plain string or { es, en }. */
  function t(v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    return v[lang] != null ? v[lang] : (v.en || v.es || '');
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch];
    });
  }
  var T = function (v) { return esc(t(v)); };
  /* Escaped text where **like this** turns bold: the key results recruiters look for in Experience. */
  function rich(v) { return T(v).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>'); }
  function get(path) {
    return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, C);
  }

  function linkOf(x) {
    var u = x.url || (x.linkKey && C.links[x.linkKey]) || '';
    /* a path to a sibling folder (the local quoting demo) only works from the disk, not on a host */
    return /^\.\.\//.test(u) && location.protocol !== 'file:' ? '' : u;
  }
  var NEW_TAB = ' target="_blank" rel="noopener"';
  var yt = function (id) { return 'https://www.youtube.com/watch?v=' + encodeURIComponent(id); };
  /* A YouTube video that plays on the page: first its picture and a play button; the YouTube player
     loads only when the visitor taps play (from youtube-nocookie.com, so nothing loads before that). */
  function ytBox(id, poster, label) {
    return '<div class="ytv" data-yt="' + esc(id) + '"><button type="button" class="ytv__b" aria-label="' + T(C.ui.videos.play) + ': ' + esc(label) + '">' +
      '<img loading="lazy" decoding="async" src="' + esc(poster) + '" alt=""><span class="ytv__i" aria-hidden="true"></span></button></div>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.ytv__b');
    if (!b) return;
    var box = b.parentNode, f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(box.dataset.yt) + '?autoplay=1&rel=0&playsinline=1';
    f.title = b.getAttribute('aria-label');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    box.replaceChildren(f);
  });
  /* A YouTube thumbnail that cannot load (offline) is removed: the dark tile with the play mark stays. */
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (img && img.tagName === 'IMG' && img.parentNode && img.parentNode.classList.contains('video__thumb')) img.remove();
  }, true);
  function chip(c) { return '<li>' + T(c) + '</li>'; }
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function between(v, a, b) { return a > b ? (a + b) / 2 : v < a ? a : v > b ? b : v; }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function ease(k) { return k * k * (3 - 2 * k); }            /* smoothstep */
  function span(a, b, v) { return clamp((v - a) / (b - a)); } /* 0..1 between a and b */

  /* ============================ 2. Renderers ============================ */

  function renderStatic() {
    document.documentElement.lang = lang;
    document.title = t(C.meta.title);
    var d = $('meta[name="description"]');
    if (d) d.setAttribute('content', t(C.meta.description));
    $$('[data-t]').forEach(function (el) { el.textContent = t(get(el.getAttribute('data-t'))); });
  }

  function hasVideos() { return C.videos.items.length > 0; }

  /* Sections in the menu, in page order. */
  var NAV_IDS = [
    ['sobre-mi', 'about'], ['recorrido', 'process'], ['ia', 'ai'], ['proyectos', 'projects'],
    ['experiencia', 'experience'], ['tecnologias', 'skills'], ['videos', 'videos'], ['servicios', 'services'], ['formacion', 'education'],
    ['contacto', 'contact']
  ];
  /* Profiles and contact: one list for the rail, the menu and the contact section. */
  var SOC = {
    linkedin: '<path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11.25H3zM9.75 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.6 4.77 6v5.7h-4v-5.05c0-1.2-.02-2.75-1.7-2.75-1.7 0-1.96 1.3-1.96 2.66V21h-4z"/>',
    github: '<path fill="currentColor" d="M12 1.6a10.4 10.4 0 0 0-3.29 20.27c.52.1.71-.22.71-.5v-1.8c-2.9.63-3.5-1.24-3.5-1.24-.48-1.2-1.16-1.53-1.16-1.53-.95-.65.07-.64.07-.64 1.05.08 1.6 1.08 1.6 1.08.93 1.6 2.44 1.14 3.04.87.09-.68.36-1.14.66-1.4-2.31-.26-4.74-1.16-4.74-5.15 0-1.14.4-2.07 1.07-2.8-.1-.26-.46-1.32.1-2.75 0 0 .88-.28 2.87 1.07a9.9 9.9 0 0 1 5.22 0c1.99-1.35 2.86-1.07 2.86-1.07.57 1.43.21 2.49.11 2.75.67.73 1.07 1.66 1.07 2.8 0 4-2.43 4.88-4.75 5.14.37.32.71.96.71 1.93v2.86c0 .28.19.6.72.5A10.4 10.4 0 0 0 12 1.6z"/>',
    whatsapp: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M20.2 11.7a8.3 8.3 0 0 1-12.2 7.3l-4.2 1.2 1.2-4.1a8.3 8.3 0 1 1 15.2-4.4z"/><path fill="currentColor" d="M9.1 7.9c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.1.1-.1.3 0 .5.6 1 1.4 1.8 2.4 2.3.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.4.3.4.5v.4c0 .5-.3.9-.7 1.1-.7.3-1.5.3-2.3.1-2.4-.8-4.3-2.7-5.1-5.1-.2-.8-.1-1.7.2-2.6z"/>',
    email: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M3.5 5.5h17v13h-17z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="m3.8 6 8.2 6.6L20.2 6"/>'
  };
  function socialList() {
    var L = C.links;
    return [
      L.linkedin && { k: 'linkedin', label: 'LinkedIn', url: L.linkedin },
      L.github && { k: 'github', label: 'GitHub', url: L.github },
      L.whatsapp && { k: 'whatsapp', label: 'WhatsApp', url: L.whatsapp },
      L.email && { k: 'email', label: t(C.contact.email), url: 'mailto:' + L.email }
    ].filter(Boolean);
  }
  function socialHTML(cls) {
    return socialList().map(function (x) {
      return '<a class="' + cls + '" href="' + esc(x.url) + '"' + (x.k === 'email' ? '' : NEW_TAB) + ' aria-label="' + esc(x.label) + '" title="' + esc(x.label) + '">' +
        '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">' + SOC[x.k] + '</svg></a>';
    }).join('');
  }

  function renderNav() {
    var ids = NAV_IDS.filter(function (p) { var el = document.getElementById(p[0]); return el && !el.hidden; });
    var nav = $('#navLinks');
    nav.setAttribute('aria-label', t(C.ui.nav.sections));
    nav.innerHTML = ids.map(function (p) {
      return '<a href="#' + p[0] + '" data-spy="' + p[0] + '">' + T(C.ui.nav[p[1]]) + '</a>';
    }).join('');
    $('#navExtra').innerHTML = '<a class="nav__quick" href="#cv">' + T(C.ui.nav.quick) + '</a><div class="nav__soc">' + socialHTML('nav__ic') + '</div>';
    var soc = $('#social');
    soc.setAttribute('aria-label', t(C.ui.social));
    soc.innerHTML = socialHTML('social__a');
    $('#navBrand').setAttribute('aria-label', t(C.meta.name) + ' · ' + t(C.meta.alias) + ' · ' + t(C.meta.alt));
    var top = $('#toTop');
    top.setAttribute('aria-label', t(C.ui.top)); top.title = t(C.ui.top);
    $('#lang').setAttribute('aria-label', t(C.ui.nav.language));
    var cvb = $('#cvBtn');
    cvb.textContent = t(C.ui.resume) + ' ↓';
    if (C.links.cv) { cvb.href = t(C.links.cv); cvb.setAttribute('aria-label', t(C.ui.cvDownload)); cvb.title = t(C.ui.cvDownload); } else cvb.hidden = true;
    SPY.cur = '';
    $$('#lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    $('#menuBtn').setAttribute('aria-label', t(C.ui.nav.sections));
  }

  function renderHero() {
    $('#heroLine').textContent = t(C.hero.line);
    $('#heroFacts').innerHTML = C.hero.facts.map(function (f) { return '<li>' + T(f) + '</li>'; }).join('');
  }

  var XP_SHOW = 2;   /* points shown per job before "Show n more" */
  function renderExperience() {
    $('#timeline').innerHTML = C.experience.items.map(function (x) {
      return '<li class="tl reveal">' +
        '<div class="tl__meta">' + (x.period ? '<span>' + T(x.period) + '</span>' : '') + '</div>' +
        '<div class="tl__body">' +
          '<h3>' + T(x.org) + '</h3>' +
          '<p class="tl__place">' + [x.role, x.place].filter(Boolean).map(T).join(' · ') +
            (x.links || []).map(function (l) { return ' · <a class="link" href="' + esc(l.url) + '"' + NEW_TAB + '>' + T(l.label) + ' ↗</a>'; }).join('') + '</p>' +
          '<ul>' + x.points.map(function (pt, j) { return '<li' + (j >= XP_SHOW ? ' hidden' : '') + '>' + rich(pt) + '</li>'; }).join('') + '</ul>' +
          (x.points.length > XP_SHOW ? '<button class="tl__more" type="button" aria-expanded="false" data-n="' + (x.points.length - XP_SHOW) + '">' +
            T(C.ui.more).replace('{n}', x.points.length - XP_SHOW) + '</button>' : '') +
        '</div></li>';
    }).join('');
    var more = $('#expMore');
    more.href = C.links.linkedin;
    more.textContent = t(C.experience.more) + ' ↗';
    more.parentNode.hidden = !C.links.linkedin;
  }

  function renderSkills() {
    $('#skills').innerHTML = C.skills.groups.map(function (g) {
      return '<div class="reveal"><dt>' + T(g.name) + '</dt><dd><ul class="chips">' + g.items.map(chip).join('') + '</ul></dd></div>';
    }).join('');
  }

  function projectLinks(p, inSheet) {
    var url = linkOf(p), out = [];
    if (url) out.push('<a class="link" href="' + esc(url) + '"' + NEW_TAB + '>' + T(p.linkLabel || C.ui.project.open) + ' ↗</a>');
    /* Extra links of the same project (e.g. a second tool), each with its own label. */
    (p.links || []).forEach(function (l) {
      out.push('<a class="link" href="' + esc(l.url) + '"' + NEW_TAB + '>' + T(l.label) + ' ↗</a>');
    });
    if (p.more) out.push('<a class="link" href="' + esc(p.more.url) + '"' + (inSheet ? ' data-close' : '') + '>' + T(p.more.label) + ' ↓</a>');
    return out.join('');
  }

  /* YouTube videos of a project: thumbnails that open YouTube in a new tab (nothing is embedded). */
  function ytThumbs(list) {
    if (!list || !list.length) return '';
    /* a video in the visitor's language goes first */
    var sorted = list.filter(function (v) { return v.lang === lang; }).concat(list.filter(function (v) { return v.lang !== lang; }));
    return '<ul class="pvids">' + sorted.map(function (v) {
      return '<li><a class="pvid" href="' + esc(yt(v.id)) + '"' + NEW_TAB + ' aria-label="' + T(C.ui.videos.watch) + ': ' + T(v.title) + '">' +
        '<span class="video__thumb"><img loading="lazy" decoding="async" alt="" src="https://i.ytimg.com/vi/' + encodeURIComponent(v.id) + '/hqdefault.jpg"><i></i></span>' +
        '<span class="pvid__t">' + T(v.title) + '</span></a></li>';
    }).join('') + '</ul>';
  }

  /* A grid card has no room for thumbnails, so its videos show as links in the card's foot,
     the one in the visitor's language first (the details sheet still shows the thumbnails). */
  function videoLinks(p) {
    var list = p.videos || [];
    var sorted = list.filter(function (v) { return v.lang === lang; }).concat(list.filter(function (v) { return v.lang !== lang; }));
    return sorted.map(function (v) {
      var tag = list.length > 1 && v.lang ? ' (' + v.lang.toUpperCase() + ')' : '';
      return '<a class="link" href="' + esc(yt(v.id)) + '"' + NEW_TAB + ' aria-label="' + T(C.ui.videos.watch) + ': ' + T(v.title) + '">▶ ' +
        T(C.ui.project.video) + tag + ' ↗</a>';
    }).join('');
  }

  /* The project's name, with its logo and slogan when it has them. */
  function nameHTML(p, id) {
    var h = '<h3' + (id ? ' id="' + id + '"' : '') + '>' + T(p.name) + '</h3>';
    if (!p.logo && !p.slogan) return h;
    return '<div class="brand">' + (p.logo ? '<img class="brand__logo" src="' + esc(p.logo) + '" alt="" width="64" height="64">' : '') +
      '<div>' + h + (p.slogan ? '<p class="brand__slogan">' + T(p.slogan) + '</p>' : '') + '</div></div>';
  }
  var STACK_MAX = 3;    /* chips on a small card (one row); the sheet shows all of them */

  /* Projects: the featured card, then a grid of cards that are all the same size.
     A card shows its picture, kind, name, one line and its links (always visible).
     "Details" opens the full sheet: text, numbers, facts, every screenshot and the stack. */
  /* The featured card's numbers count up once, the first time they come into view. */
  var countIO = null;
  function countUp() {
    if (countIO) { countIO.disconnect(); countIO = null; }
    if (reduceMotion.matches || !('IntersectionObserver' in window)) return;
    var els = $$('#cards .card--lead .card__stats b');
    els.forEach(function (b) {
      var m = /^(\D*)(\d[\d.,\u202f\u00a0 ]*\d|\d)(.*)$/.exec(b.textContent);
      if (!m) return;
      b.setAttribute('data-final', b.textContent);
      b.setAttribute('data-n', m[2].replace(/\D/g, ''));
      b.setAttribute('data-sep', (m[2].match(/[.,\u202f\u00a0 ]/) || [''])[0]);
      b.setAttribute('data-pre', m[1]); b.setAttribute('data-suf', m[3]);
      b.style.minWidth = b.offsetWidth + 'px';
    });
    countIO = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return;
        countIO.unobserve(e.target);
        var b = e.target, n = +b.getAttribute('data-n'), sep = b.getAttribute('data-sep'), t0 = performance.now(), D = 1400;
        if (!n) return;
        (function step(now) {
          var k = Math.min(1, (now - t0) / D), v = Math.round(n * (1 - Math.pow(1 - k, 3)));
          var s = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
          b.textContent = k < 1 ? b.getAttribute('data-pre') + s + b.getAttribute('data-suf') : b.getAttribute('data-final');
          if (k < 1) requestAnimationFrame(step);
        })(t0);
      });
    }, { threshold: 0.6 });
    els.forEach(function (b) { if (b.hasAttribute('data-n')) countIO.observe(b); });
  }

  function renderProjects() {
    var P = C.projects.items, U = C.ui.project, lead = P[0];
    var leadHTML = '<article class="card card--lead reveal">' +
      '<div class="card__a">' +
        '<p class="card__kind">' + T(lead.kind) + (lead.year ? ' <span>' + T(lead.year) + '</span>' : '') + '</p>' +
        nameHTML(lead) +
        (lead.lead ? '<p class="card__lead">' + T(lead.lead) + '</p>' : '') +
        '<p class="card__text">' + T(lead.text) + '</p>' +
      '</div>' +
      '<div class="card__b">' +
        (lead.stats ? '<ul class="card__stats">' + lead.stats.map(function (st) {
          return '<li><b>' + T(st.v) + '</b><span>' + T(st.k) + '</span></li>';
        }).join('') + '</ul>' : '') +
        ytThumbs(lead.videos) +
        '<div class="card__foot">' + projectLinks(lead) + '<button type="button" class="card__more" data-d="0">' + T(U.details) + '</button></div>' +
      '</div>' + shotsHTML(lead, 0) + '</article>';
    var grid = P.slice(1).map(function (p, k) {
      var i = k + 1, stack = p.stack || [];
      return '<article class="card reveal">' +
        '<div class="card__media">' + (p.shots && p.shots.length ? shotsHTML(p, i) : artHTML(p)) + '</div>' +
        '<div class="card__body">' +
          '<p class="card__kind"><b class="card__k" title="' + T(p.kind) + '">' + T(p.kind) + '</b>' + (p.year ? ' <span>' + T(p.year) + '</span>' : '') + '</p>' +
          nameHTML(p) +
          '<p class="card__text">' + T(p.short) + '</p>' +
          (stack.length ? '<ul class="chips">' + stack.slice(0, STACK_MAX).map(chip).join('') +
            (stack.length > STACK_MAX ? '<li class="chips__n">+' + (stack.length - STACK_MAX) + '</li>' : '') + '</ul>' : '') +
        '</div>' +
        '<div class="card__foot">' + projectLinks(p) + videoLinks(p) + '<button type="button" class="card__more" data-d="' + i + '">' + T(U.details) + '</button></div>' +
        '</article>';
    }).join('');
    $('#cards').innerHTML = leadHTML + '<div class="cards__grid">' + grid + '</div>';
  }

  /* A card with no screenshot gets a simple drawn panel with its own words (illustration). */
  function artHTML(p) {
    var a = p.art;
    if (!a) return '<div class="card__art"><b>' + T(p.name) + '</b></div>';
    return '<div class="card__art card__art--list"><p>' + T(a.title) + '</p><ul>' + a.lines.map(function (l) {
      return '<li><i aria-hidden="true">✓</i>' + T(l) + '</li>';
    }).join('') + '</ul></div>';
  }

  /* Screenshots: on a small card the first one (with a counter); on the featured card and in the sheet, all of them. */
  function shotsHTML(p, pi, all, phase) {
    var items = (p.shots || []).map(function (sh, i) { return { sh: sh, i: i }; })
      .filter(function (x) { return (x.sh.phase || '') === (phase || ''); });
    if (!items.length) return '';
    var many = pi === 0 || all, list = many ? items : items.slice(0, 1), n = items.length;
    return '<div class="shots' + (pi === 0 && !all ? ' shots--lead' : '') + (all ? ' shots--sheet' : '') + '">' + list.map(function (x) {
      var sh = x.sh;
      return '<button type="button" class="shot' + (sh.logo ? ' shot--logo' : '') + '" data-p="' + pi + '" data-i="' + x.i + '" aria-label="' + T(C.ui.shots.open) + ': ' + T(sh.alt) + '">' +
        '<img loading="lazy" decoding="async" src="' + esc(sh.src) + '" alt="">' +
        (!many && n > 1 ? '<span class="shot__n">1 / ' + n + '</span>' : '') + '</button>';
    }).join('') + '</div>';
  }

  /* The project sheet: a native <dialog> with everything about one project. */
  var PD = { el: null, i: 0 };
  function sheet() {
    if (PD.el) return PD.el;
    var d = document.createElement('dialog');
    d.className = 'pd';
    d.setAttribute('aria-labelledby', 'pdTitle');
    d.addEventListener('click', function (e) {
      if (e.target === d || e.target.closest('[data-close]')) { d.close(); return; }
      var b = e.target.closest('.shot');
      if (b) openShot(+b.getAttribute('data-p'), +b.getAttribute('data-i'));
    });
    document.body.appendChild(d);
    PD.el = d;
    return d;
  }
  function openSheet(i) {
    var p = C.projects.items[i], d = sheet(), U = C.ui.project;
    PD.i = i;
    d.innerHTML = '<div class="pd__in">' +
      '<button type="button" class="lb__b pd__x" data-close aria-label="' + T(C.ui.shots.close) + '">✕</button>' +
      '<p class="card__kind">' + T(p.kind) + (p.year ? ' <span>' + T(p.year) + '</span>' : '') + '</p>' +
      nameHTML(p, 'pdTitle') +
      (p.lead ? '<p class="card__lead">' + T(p.lead) + '</p>' : '') +
      '<p class="pd__text">' + T(p.text) + '</p>' +
      (p.stats ? '<ul class="card__stats">' + p.stats.map(function (st) { return '<li><b>' + T(st.v) + '</b><span>' + T(st.k) + '</span></li>'; }).join('') + '</ul>' : '') +
      shotsHTML(p, i, true) +
      (p.videos && p.videos.length ? '<h4 class="pd__h">' + T(U.videos) + '</h4>' + ytThumbs(p.videos) : '') +
      (p.facts ? '<ul class="card__facts">' + p.facts.map(function (f) { return '<li>' + rich(f) + '</li>'; }).join('') + '</ul>' : '') +
      (p.note ? '<p class="card__note">' + T(p.note) + '</p>' : '') +
      (p.stack ? '<ul class="chips">' + p.stack.map(chip).join('') + '</ul>' : '') +
      processHTML(p, i) +
      '<div class="card__foot">' + projectLinks(p, true) + '</div>' +
    '</div>';
    if (d.showModal) { if (!d.open) d.showModal(); } else d.setAttribute('open', '');
    $('.pd__x', d).focus();
  }

  /* The road to the current version (only some projects have one): text, facts, earlier shots and videos. */
  function processHTML(p, i) {
    var x = p.process;
    if (!x) return '';
    return '<section class="pd__proc"><h4 class="pd__h">' + T(x.title) + '</h4>' +
      (x.text ? '<p class="pd__text">' + T(x.text) + '</p>' : '') +
      shotsHTML(p, i, true, 'process') + ytThumbs(x.videos) +
      (x.facts ? '<ul class="card__facts">' + x.facts.map(function (f) { return '<li>' + rich(f) + '</li>'; }).join('') + '</ul>' : '') +
      '</section>';
  }

  /* The viewer: a native <dialog>, so Escape and focus handling come from the browser. */
  var LB = { el: null, p: 0, i: 0 };
  function lightbox() {
    if (LB.el) return LB.el;
    var d = document.createElement('dialog');
    d.className = 'lb';
    d.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button type="button" class="lb__b lb__x" data-lb="x">✕</button>' +
      '<button type="button" class="lb__b lb__p" data-lb="-1">‹</button><button type="button" class="lb__b lb__n" data-lb="1">›</button>';
    d.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lb]');
      if (b) { if (b.getAttribute('data-lb') === 'x') d.close(); else lbShow(LB.i + +b.getAttribute('data-lb')); return; }
      if (e.target === d) d.close();          /* a click on the dimmed backdrop */
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') lbShow(LB.i + 1);
      if (e.key === 'ArrowLeft') lbShow(LB.i - 1);
    });
    document.body.appendChild(d);
    LB.el = d;
    return d;
  }
  function lbShow(i) {
    var list = C.projects.items[LB.p].shots, n = list.length, d = LB.el;
    LB.i = (i + n) % n;
    var s = list[LB.i];
    $('img', d).src = s.src;
    $('img', d).alt = t(s.alt);
    $('figcaption', d).textContent = t(s.alt) + (n > 1 ? ' · ' + t(C.ui.shots.of).replace('{i}', LB.i + 1).replace('{n}', n) : '');
    $('.lb__x', d).setAttribute('aria-label', t(C.ui.shots.close));
    $('.lb__p', d).setAttribute('aria-label', t(C.ui.shots.prev));
    $('.lb__n', d).setAttribute('aria-label', t(C.ui.shots.next));
    $('.lb__p', d).hidden = $('.lb__n', d).hidden = n < 2;
  }

  /* Research: a plain list, hidden while empty. Videos: thumbnails that open YouTube (nothing is embedded). */
  function renderLists() {
    var r = C.research.items;
    $('#investigaciones').hidden = !r.length;
    $('#researchList').innerHTML = r.map(function (x) {
      var body = '<h3>' + T(x.title) + '</h3>' + (x.text ? '<p>' + T(x.text) + '</p>' : '');
      return '<li class="reveal">' + (x.date ? '<span class="rows__date">' + T(x.date) + '</span>' : '<span></span>') +
        (x.url ? '<a href="' + esc(x.url) + '"' + NEW_TAB + '>' + body + '</a>' : '<div>' + body + '</div>') + '</li>';
    }).join('');

    var r = C.videos.reel, box = $('#reel');
    box.hidden = !r;
    if (r) {
      var txt = '<p class="video__kind">' + T(r.kind) + '</p><h3>' + T(r.title) + '</h3><p>' + T(r.text) + '</p>';
      if ($('.ytv', box)) $('.reel__t', box).innerHTML = txt;   /* keep the player (and its position) when the language changes */
      else box.innerHTML = '<div class="reel__t">' + txt + '</div>' + ytBox(r.yt, r.poster, t(r.title));
    }
    $('#videos').hidden = !hasVideos() && !r;
    /* Each video plays on the page. On a language change only the words change, so a video that is playing keeps going. */
    var list = $('#videoList'), V = C.videos.items;
    var meta = function (x) {
      return (x.kind ? '<p class="video__kind">' + T(x.kind) + '</p>' : '') + '<h3>' + T(x.title) + '</h3>' +
        (x.text ? '<p class="video__text">' + T(x.text) + '</p>' : '') +
        (x.link ? '<p class="video__more"><a class="link" href="' + esc(x.link.url) + '"' + NEW_TAB + '>' + T(x.link.label) + ' ↗</a></p>' : '');
    };
    if ($$('.video', list).length === V.length) {
      $$('.video', list).forEach(function (el, k) { $('.video__meta', el).innerHTML = meta(V[k]); });
    } else {
      list.innerHTML = V.map(function (x) {
        return '<article class="video reveal">' + ytBox(x.yt, x.poster, t(x.title)) + '<div class="video__meta">' + meta(x) + '</div></article>';
      }).join('');
    }
  }

  function renderServices() {
    $('#steps').innerHTML = C.services.steps.map(function (st, i) {
      return '<li><span>0' + (i + 1) + '</span><h3>' + T(st.name) + '</h3><p>' + T(st.text) + '</p></li>';
    }).join('');
    /* Four cards: each service is one line that opens to its description, so the section stays short. */
    $('#serviceGroups').className = 'svc2';
    $('#serviceGroups').innerHTML = C.services.groups.map(function (g, i) {
      return '<section class="svc2__card reveal"><header><span>' + pad(i + 1) + '</span><h3>' + T(g.name) + '</h3><p>' + T(g.text) + '</p></header>' +
        g.items.map(function (it) {
          return '<details class="svc2__item"><summary>' + T(it.name) + '</summary><p>' + T(it.text) + '</p></details>';
        }).join('') + '</section>';
    }).join('');
    $('#servicesCta').href = C.links.whatsapp;
  }

  /* courses = true lists the recent courses ("Continuous learning"); false lists education and certifications. */
  function eduHTML(courses) {
    return C.about.education.filter(function (e) { return !!e.course === courses; }).map(function (e) {
      return '<li><span>' + T(e.year) + '</span><b>' + T(e.name) + '</b><i>' + T(e.org) + '</i></li>';
    }).join('');
  }

  function renderAbout() {
    $('#bio').innerHTML = C.about.bio.map(function (p) { return '<p>' + T(p) + '</p>'; }).join('');
    $('#aboutFacts').innerHTML = C.about.facts.map(function (f) {
      return '<div><dt>' + T(f.k) + '</dt><dd>' + T(f.v) + '</dd></div>';
    }).join('');
    $('#education').innerHTML = eduHTML(false);
    $('#courses').innerHTML = eduHTML(true);
    $$('#photo .about__img').forEach(function (im) {
      im.alt = t(im.getAttribute('data-i') === '1' ? (C.about.photoAlt2 || C.about.photoAlt) : C.about.photoAlt);
    });
  }

  /* The photo is optional: the initials stay until a file in links.photo really loads, so there is never a broken image.
     With two photos (the portrait and Arcane Coder) they take turns: blue "digital rain" falls and fills the frame,
     the photo changes behind it, and the rain clears from the top to show the other one. */
  var RAIN_GLYPHS = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789012345愛夢力希望勝利天使勇気';
  function loadPhoto() {
    var list = [].concat(C.links.photo || []).filter(Boolean), box = $('#photo'), imgs = [], k = 0, busy = false;
    if (!list.length) return;
    var alts = [C.about.photoAlt, C.about.photoAlt2 || C.about.photoAlt];
    list.forEach(function (src, i) {
      var im = new Image();
      im.onload = function () {
        im.className = 'about__img';
        im.setAttribute('data-i', String(i));
        box.appendChild(im);
        box.classList.add('has-photo');
        imgs[i] = im;
        show(imgs[k] ? k : i);
      };
      im.src = src;
    });
    function show(j) {
      k = j;
      imgs.forEach(function (im, i) {
        if (!im) return;
        im.classList.toggle('is-on', i === j);
        im.alt = t(alts[i]);
        if (i === j) im.removeAttribute('aria-hidden'); else im.setAttribute('aria-hidden', 'true');
      });
    }
    if (reduceMotion.matches) return;
    setInterval(function () {
      var ready = imgs.filter(Boolean);
      if (ready.length < 2 || busy || document.hidden) return;
      var next = (k + 1) % imgs.length;
      while (!imgs[next]) next = (next + 1) % imgs.length;
      var r = box.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) { show(next); return; }   /* off screen: no show needed */
      busy = true;
      digitalRain(box, function () { show(next); }, function () { busy = false; });
    }, 7000);
  }

  /* Falls and covers (column by column, about 1 s), swaps the photo while covered, then clears from the top (about 1 s). */
  function digitalRain(box, swap, done) {
    var W = box.clientWidth, H = box.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    if (!W || !H) { swap(); done(); return; }
    var cv = document.createElement('canvas');
    cv.className = 'about__rain';
    cv.setAttribute('aria-hidden', 'true');
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    box.appendChild(cv);
    var g = cv.getContext('2d');
    g.scale(dpr, dpr);
    var fs = Math.max(12, Math.round(W / 20)), cols = Math.ceil(W / fs), A = 1000, B = 1100, t0 = 0, swapped = false, i, n;
    g.font = '600 ' + fs + 'px "MS Gothic", "Yu Gothic", "Hiragino Kaku Gothic ProN", "Noto Sans JP", "Noto Sans CJK JP", ui-monospace, monospace';
    g.textBaseline = 'top';
    var d1 = [], d2 = [];
    for (i = 0; i < cols; i++) { d1[i] = Math.random() * 0.4; d2[i] = Math.random() * 0.4; }
    var glyph = function () { return RAIN_GLYPHS.charAt(Math.floor(Math.random() * RAIN_GLYPHS.length)); };
    var row = function (y) { return Math.floor(y / fs) * fs; };
    var blue = function () { return 'rgba(' + (70 + Math.random() * 40 | 0) + ',' + (110 + Math.random() * 50 | 0) + ',' + (200 + Math.random() * 55 | 0) + ',' + (0.45 + Math.random() * 0.55).toFixed(2) + ')'; };
    function frame(now) {
      if (!t0) t0 = now;
      var tt = now - t0, u, p, x, y;
      if (tt < A) {
        u = tt / A;
        for (i = 0; i < cols; i++) {
          p = clamp((u - d1[i]) / (1 - d1[i])); y = p * p * (H + fs * 2); x = i * fs;
          if (y <= 0) continue;
          g.fillStyle = 'rgba(2, 6, 18, .2)'; g.fillRect(x, 0, fs, y);
          for (n = 0; n < 2; n++) { g.fillStyle = blue(); g.fillText(glyph(), x, row(Math.random() * y)); }
          g.fillStyle = '#dce8ff'; g.fillText(glyph(), x, row(y) - fs);
        }
      } else {
        if (!swapped) { swapped = true; swap(); }
        u = (tt - A) / B;
        for (i = 0; i < cols; i++) {
          p = clamp((u - d2[i]) / (1 - d2[i])); y = p * (H + fs * 2); x = i * fs;
          g.fillStyle = 'rgba(2, 6, 18, .2)'; g.fillRect(x, y, fs, H - y + fs);
          for (n = 0; n < 2; n++) { g.fillStyle = blue(); g.fillText(glyph(), x, row(y + Math.random() * (H - y))); }
          g.clearRect(x, 0, fs, Math.max(0, row(y) - fs));
          if (y < H + fs) { g.fillStyle = '#dce8ff'; g.fillText(glyph(), x, row(y) - fs); }
        }
        if (tt >= A + B) { cv.remove(); done(); return; }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function contactItems() {
    var L = C.links;
    return [
      L.whatsapp && { label: t(C.contact.whatsapp), value: L.phone, url: L.whatsapp },
      L.email && { label: t(C.contact.email), value: L.email, url: 'mailto:' + L.email },
      L.linkedin && { label: 'LinkedIn', value: L.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), url: L.linkedin },
      L.github && { label: 'GitHub', value: L.github.replace(/^https?:\/\/(www\.)?/, ''), url: L.github }
    ].filter(Boolean);
  }

  function renderContact() {
    $('#contactLinks').innerHTML = contactItems().map(function (c) {
      return '<a href="' + esc(c.url) + '"' + (/^mailto:/.test(c.url) ? '' : NEW_TAB) + '>' +
        '<span>' + esc(c.label) + '</span><b>' + esc(c.value) + '</b></a>';
    }).join('');
  }

  /* ========================== 3. Scroll and resize ========================== */
  var NAV_H = 52;                        /* height of the fixed header, in px */

  function onScroll() {
    queueSpy();
    if (LP) LP.target = clamp((window.scrollY - LP.start) / LP.len);
  }
  function onResize() {
    if (LP) measureLoop();
  }

  /* ====================== 3b. AI in production (Tenshi) ======================
     One request through the 8 steps: a packet travels the rail, each step lights up
     and the console types its line. It loops while the section is on screen and stops
     for good once the visitor picks a step or presses Pause. The OWASP card turns its
     risks on its own the same way, until one is picked.
     With reduced motion nothing moves: the console shows every line up to the chosen step.
  ============================================================================ */
  var HS = { sel: 0, timer: 0, typing: 0, hold: 0, playing: false, user: false, visible: false,
             owasp: 0, otimer: 0, ouser: false, ovisible: false };
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function hoodRun() { return C.hood.run; }

  function logLine(i, txt) {
    return '<b>' + pad(i + 1) + '</b> ' + esc(txt).replace(/✓/g, '<span class="ok">✓</span>').replace(/waiting for approval/g, '<span class="wait">waiting for approval</span>');
  }
  /* Lines before `upto` are complete; line `upto` is the current one, whole or `typed` so far. */
  function renderLog(upto, typed) {
    var lines = hoodRun().log || [], out = '';
    for (var i = 0; i < upto && i < lines.length; i++) out += '<div>' + logLine(i, lines[i]) + '</div>';
    if (upto < lines.length) {
      out += '<div class="is-now">' + (typed == null ? logLine(upto, lines[upto]) : '<b>' + pad(upto + 1) + '</b> ' + esc(typed)) + '<i class="ai__cur"></i></div>';
    }
    $('#aiLog').innerHTML = out;
  }
  function typeLine(i) {
    clearInterval(HS.typing);
    var line = (hoodRun().log || [])[i] || '', k = 0;
    if (!HS.playing) { renderLog(i); return; }
    renderLog(i, '');
    HS.typing = setInterval(function () {
      k += 2;
      if (k >= line.length) { clearInterval(HS.typing); renderLog(i); return; }
      renderLog(i, line.slice(0, k));
    }, 18);
  }

  function renderRail() {
    var V = hoodRun(), n = V.main.length, flow = $('#hoodFlow'), w = $('#aiRun .ai__railw');
    if (flow.getAttribute('data-lang') !== lang) {
      flow.setAttribute('data-lang', lang);
      flow.innerHTML = V.main.map(function (x, i) {
        return '<li><button type="button" data-i="' + i + '"><span>' + pad(i + 1) + '</span><b>' + T(x.n) + '</b></button></li>';
      }).join('');
    }
    $$('#hoodFlow li').forEach(function (li, i) {
      li.className = i < HS.sel ? 'is-done' : i === HS.sel ? 'is-on' : '';
      li.firstChild.setAttribute('aria-pressed', String(i === HS.sel));
    });
    w.style.setProperty('--n', n);
    w.style.setProperty('--p', n > 1 ? HS.sel / (n - 1) : 0);
    w.style.setProperty('--x', ((HS.sel + 0.5) / n * 100) + '%');
  }
  function renderInfo() {
    var V = hoodRun(), n = V.main.length, it = V.main[HS.sel], d = $('#hoodDetail');
    d.setAttribute('aria-live', HS.playing ? 'off' : 'polite');
    d.innerHTML = '<div class="ai__in"><p class="hood__n">' + T(C.loop.step) + ' ' + pad(HS.sel + 1) + ' / ' + pad(n) + '</p>' +
      '<h3>' + T(it.n) + '</h3><p>' + T(it.w) + '</p><code>' + esc(it.f) + '</code></div>';
  }
  function renderToggle() {
    var b = $('#aiToggle');
    b.hidden = reduceMotion.matches;
    b.innerHTML = '<i aria-hidden="true">' + (HS.playing ? '❚❚' : '▶') + '</i>' + T(HS.playing ? C.hood.pause : C.hood.play);
    $('#aiTermS').textContent = HS.playing ? '● ' + t(C.hood.live) : '';
  }
  function hoodGo(i, typed) {
    HS.sel = i;
    renderRail(); renderInfo();
    if (typed) typeLine(i); else { clearInterval(HS.typing); renderLog(i); }
  }
  function hoodTick() {
    if (HS.sel < hoodRun().main.length - 1) { hoodGo(HS.sel + 1, true); return; }
    if (++HS.hold >= 2) { HS.hold = 0; hoodGo(0, true); }   /* hold the finished run a moment, then start over */
  }
  function hoodStart() {
    if (HS.timer || reduceMotion.matches) return;
    HS.playing = true; HS.hold = 0; renderToggle(); renderInfo();
    typeLine(HS.sel);
    HS.timer = setInterval(hoodTick, 2600);
  }
  function hoodStop() {
    clearInterval(HS.timer); clearInterval(HS.typing); HS.timer = 0;
    HS.playing = false; renderToggle(); renderInfo(); renderLog(HS.sel);
  }

  function owaspAnswer() {
    var o = C.hood.run.owasp.items[HS.owasp], ans = $('#owasp .owasp__ans');
    ans.setAttribute('aria-live', HS.otimer ? 'off' : 'polite');
    ans.innerHTML = '<p class="owasp__t"><b>' + o[0] + ' · ' + esc(o[1]) + '</b></p>' +
      (o[3] ? '<p class="owasp__case"><span>' + T(C.hood.owaspCase) + '</span>' + T(o[3]) + '</p>' : '') +
      '<p class="owasp__fix"><span>' + T(C.hood.owaspFix || '') + '</span>' + T(o[2]) + '</p>' +
      (HS.otimer ? '<i class="owasp__prog" aria-hidden="true"></i>' : '');
    $$('#owasp [data-o]').forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === HS.owasp)); });
  }
  function renderOwasp() {
    var O = C.hood.run.owasp, el = $('#owasp');
    if (el.getAttribute('data-lang') !== lang) {
      el.setAttribute('data-lang', lang);
      el.innerHTML = '<div class="owasp__head"><b class="owasp__big">10/10</b><div><h3>' + T(O.title) + '</h3><p>' + T(C.hood.owaspText) + '</p></div></div>' +
        '<div class="owasp__grid">' + O.items.map(function (x, i) {
          return '<button type="button" data-o="' + i + '"><span>' + x[0] + '</span><b>' + esc(x[1]) + '</b></button>';
        }).join('') + '</div><div class="owasp__ans"></div>';
    }
    owaspAnswer();
  }
  function owaspStart() {
    if (HS.otimer || HS.ouser || reduceMotion.matches) return;
    HS.otimer = setInterval(function () { HS.owasp = (HS.owasp + 1) % C.hood.run.owasp.items.length; owaspAnswer(); }, 5500);
    owaspAnswer();
  }
  function owaspStop() { if (HS.otimer) { clearInterval(HS.otimer); HS.otimer = 0; owaspAnswer(); } }

  function renderHood() {
    if (!C.hood) { $('#ia').hidden = true; return; }
    var V = hoodRun();
    $('#hoodIntro').textContent = t(V.intro);
    $('#aiTermT').textContent = t(C.hood.term);
    renderRail(); renderInfo(); renderToggle(); renderLog(HS.sel);
    $('#hoodSide').textContent = t(V.side);
    $('#hoodCaps').innerHTML = V.extra.map(function (x, i) {
      return '<article class="aicap"><h4>' + T(x.n) + '</h4><p>' + T((V.short || [])[i] || x.w) + '</p></article>';
    }).join('');
    renderOwasp();
  }

  function setupHood() {
    if (!C.hood) return;
    $('#hoodFlow').addEventListener('click', function (e) {
      var b = e.target.closest('[data-i]');
      if (!b) return;
      HS.user = true; if (HS.playing) hoodStop();
      hoodGo(+b.getAttribute('data-i'), false);
    });
    $('#aiToggle').addEventListener('click', function () {
      if (HS.playing) { HS.user = true; hoodStop(); return; }
      HS.user = false;
      if (HS.sel >= hoodRun().main.length - 1) hoodGo(0, false);
      hoodStart();
    });
    $('#owasp').addEventListener('click', function (e) {
      var b = e.target.closest('[data-o]');
      if (!b) return;
      HS.ouser = true; owaspStop();
      HS.owasp = +b.getAttribute('data-o'); owaspAnswer();
      $('#owasp [data-o="' + HS.owasp + '"]').focus();
    });
    function wake() {
      if (document.hidden || $('#contenido').hidden) return;
      if (HS.visible && !HS.user) hoodStart();
      if (HS.ovisible) owaspStart();
    }
    if (!reduceMotion.matches && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        HS.visible = en[0].isIntersecting;
        if (HS.visible) wake(); else if (HS.playing) hoodStop();
      }, { threshold: 0.35 }).observe($('#aiRun'));
      new IntersectionObserver(function (en) {
        HS.ovisible = en[0].isIntersecting;
        if (HS.ovisible) wake(); else owaspStop();
      }, { threshold: 0.35 }).observe($('#owasp'));
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { if (HS.playing) hoodStop(); owaspStop(); } else wake();
    });
  }

  /* ===================== 3c. The 3D loop: from zero to production =====================
     A pinned stage: app.js turns the scroll position into `p`
     and fades the text; loop3d.js draws the stations. The canvas renders only while
     the section is on screen. Reduced motion or no WebGL: the six steps as a strip.
  ==================================================================================== */
  var LP = null;

  function loopStatic(el) {
    var Lp = C.loop;
    el.className = 'path';
    el.style.height = '';
    el.innerHTML = '<div class="wrap"><header class="reveal"><h2 class="h2" id="loopTitle">' + T(Lp.title) + ' <em>' + T(Lp.sub) + '</em></h2></header>' +
      '<ol class="path__steps">' + Lp.steps.map(function (st, i) {
        return '<li class="reveal"><span>0' + (i + 1) + '</span><h3>' + T(st.name) + '</h3><p>' + T(st.title) + '</p></li>';
      }).join('') + '</ol>' +
      '<p class="path__cta reveal"><a class="link" href="#proyectos">' + T(Lp.end.cta) + ' ↓</a></p></div>';
  }

  function renderLoop() {
    var el = $('#recorrido'), Lp = C.loop;
    if (!el || !Lp) return;
    if (LP) { if (LP.io) LP.io.disconnect(); cancelAnimationFrame(LP.raf); LP.g.dispose(); LP = null; }
    if (reduceMotion.matches || !window.THREE || !window.Loop3D) { loopStatic(el); return; }
    var n = Lp.steps.length;
    el.className = 'loop';
    el.style.height = (100 + Lp.steps.length * 56) + 'vh';
    el.innerHTML =
      '<div class="loop__pin"><i class="loop__glow"></i><canvas class="loop__c" aria-hidden="true"></canvas>' +
        '<div class="loop__intro"><h2 class="h2" id="loopTitle">' + T(Lp.title) + '</h2><p>' + T(Lp.sub) + '</p></div>' +
        '<div class="loop__panels">' + Lp.steps.map(function (st, i) {
          return '<article class="lpanel" data-i="' + i + '"><p class="panel__n">' + T(Lp.step) + ' 0' + (i + 1) + ' / 0' + n + ' · ' + T(st.name) + '</p>' +
            '<h3>' + T(st.title) + '</h3><p class="panel__text">' + T(st.text) + '</p>' +
            (st.tools ? '<ul class="lpanel__tools" aria-label="' + T(Lp.tools) + '">' + st.tools.map(function (x) { return '<li>' + T(x) + '</li>'; }).join('') + '</ul>' : '') +
            ((st.ex || st.s) ? '<div class="lpanel__more">' +
              (st.ex ? '<button type="button" class="lpanel__pill lpanel__pill--ex" aria-expanded="false" aria-controls="lp' + i + 'ex">' + T(Lp.ex) + '</button>' : '') +
              (st.s ? '<button type="button" class="lpanel__pill lpanel__pill--s" aria-expanded="false" aria-controls="lp' + i + 's">' + T(Lp.sec) + '</button>' : '') +
              (st.ex ? '<p class="lpanel__pop lpanel__pop--ex" id="lp' + i + 'ex">' + T(st.ex) + '</p>' : '') +
              (st.s ? '<p class="lpanel__pop lpanel__pop--s" id="lp' + i + 's">' + T(st.s) + '</p>' : '') +
            '</div>' : '') +
            (st.v ? '<div class="lpanel__m"><b>' + T(st.v) + '</b><span>' + T(st.k) + '</span></div>' : '') +
            '</article>';
        }).join('') +
        '<article class="lpanel" data-i="' + n + '"><p class="panel__n">' + T(Lp.end.kicker) + '</p><h3>' + T(Lp.end.title) + '</h3>' +
          '<p class="panel__text">' + T(Lp.end.text) + '</p><a class="btn btn--light" href="#proyectos">' + T(Lp.end.cta) + ' ↓</a></article></div>' +
        '<nav class="loop__dots" aria-label="' + T(Lp.nav) + '">' + Lp.steps.map(function (st, i) {
          return '<button type="button" data-i="' + i + '"><i></i><span>' + T(st.name) + '</span></button>';
        }).join('') + '</nav>' +
      '</div>';
    var pin = $('.loop__pin', el), g = window.Loop3D($('.loop__c', el), pin);
    if (!g) { loopStatic(el); return; }
    var byI = function (sel) { return $$(sel, el).sort(function (a, b) { return a.getAttribute('data-i') - b.getAttribute('data-i'); }); };
    LP = { el: el, pin: pin, g: g, intro: $('.loop__intro', el), panels: byI('.lpanel'), dots: byI('.loop__dots button'), dotsBox: $('.loop__dots', el),
      n: n, p: 0, target: 0, active: -2, raf: 0, vis: false, t: 0 };
    LP.dots.forEach(function (b, i) {
      b.addEventListener('click', function () {
        var M = window.Loop3D.marks;
        window.scrollTo({ top: LP.start + (M.P0 + (i + 0.5) * M.STEP) * LP.len, behavior: 'smooth' });
      });
    });
    measureLoop();
    LP.p = LP.target;
    drawLoop(performance.now());
    if ('IntersectionObserver' in window) {
      LP.io = new IntersectionObserver(function (en) {
        LP.vis = en[0].isIntersecting;
        if (LP.vis && !LP.raf) LP.raf = requestAnimationFrame(tickLoop);
      });
      LP.io.observe(el);
    }
  }

  function measureLoop() {
    var vw = LP.pin.clientWidth;
    LP.el.classList.toggle('loop--narrow', vw < 900);
    LP.start = LP.el.getBoundingClientRect().top + window.scrollY;
    LP.len = Math.max(1, LP.el.offsetHeight - LP.pin.clientHeight);
    LP.target = clamp((window.scrollY - LP.start) / LP.len);
    LP.g.size();
  }

  function drawLoop(now) {
    var M = window.Loop3D.marks, p = LP.p, i, a, b, o, best = -1, bestO = 0.5;
    var intro = span(0.015, M.P0 - 0.012, p);
    LP.intro.style.opacity = (1 - intro).toFixed(3);
    LP.intro.style.transform = 'translate3d(0,' + (-intro * 36).toFixed(1) + 'px,0)';
    LP.dotsBox.style.opacity = intro.toFixed(3);
    for (i = 0; i <= LP.n; i++) {
      if (i < LP.n) { a = M.P0 + i * M.STEP; b = a + M.STEP; o = Math.min(span(a, a + 0.022, p), 1 - span(b - 0.022, b, p)); }
      else { a = M.P_END; b = 1; o = span(a, a + 0.03, p); }
      var local = clamp((p - a) / (b - a));
      LP.panels[i].style.opacity = o.toFixed(3);
      LP.panels[i].style.transform = 'translate3d(0,' + ((0.5 - local) * 26).toFixed(1) + 'px,0)';
      if (o > bestO) { bestO = o; best = i; }
    }
    if (best !== LP.active) {
      LP.active = best;
      closeLoopPops();
      LP.panels.forEach(function (pn, j) {
        pn.classList.toggle('is-on', j === best);
        $$('a', pn).forEach(function (lnk) { lnk.tabIndex = j === best ? 0 : -1; });
      });
      LP.dots.forEach(function (d, j) {
        if (j === best) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
      });
    }
    LP.g.draw(p, now / 1000);
  }

  /* "In practice" and "Security" open as a small card over their step, one at a time. */
  function closeLoopPops(except) {
    $$('#recorrido .lpanel__pill[aria-expanded="true"]').forEach(function (b) { if (b !== except) b.setAttribute('aria-expanded', 'false'); });
  }

  function tickLoop(now) {
    LP.raf = 0;
    if (!LP.vis || $('#contenido').hidden) { LP.t = 0; return; }
    var dt = Math.min(100, LP.t ? now - LP.t : 16), diff = LP.target - LP.p;
    LP.t = now;
    LP.p = Math.abs(diff) < 0.0004 ? LP.target : LP.p + diff * (1 - Math.exp(-dt / 90));
    drawLoop(now);
    LP.raf = requestAnimationFrame(tickLoop);
  }

  /* ========================= 4. Hero name swap ==========================
     "Fabián Rosales" (7 s) → letters scramble → "Arcane Coder" (4 s) → back.
     Only the visible, aria-hidden copy changes; the real heading text never does.
     Paused while the tab is hidden; not started at all with reduced motion.
  ====================================================================== */
  /* Hero: faint blue "digital rain" behind the name, the same glyphs as the photo change in About.
     About 20 frames a second, only while the hero is on screen; nothing at all with reduced motion. */
  function heroRain() {
    var cv = $('#heroRain'), hero = $('#inicio');
    if (!cv || !cv.getContext || reduceMotion.matches) return;
    var ctx = cv.getContext('2d'), cols = [], fs = 15, W = 0, H = 0, raf = 0, last = 0, seen = true;
    /* Phones get their own settings: sharper and brighter glyphs, longer trails and columns that
       come back sooner. Without them the few narrow columns look like stray pixels, not rain. */
    var small = false, fade = .1, respawn = .96, alphaMin = .45;
    function size() {
      W = hero.clientWidth; H = hero.clientHeight;
      small = W < 700;
      var dpr = Math.min(window.devicePixelRatio || 1, small ? 2 : 1.5);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fs = 15;
      fade = small ? .065 : .1;          /* lower = longer trails */
      respawn = small ? .9 : .96;        /* lower = an empty column starts again sooner */
      alphaMin = small ? .6 : .45;
      cols = [];
      for (var i = 0, n = Math.ceil(W / fs); i < n; i++) {
        cols.push({ y: small ? H * (Math.random() * 1.1 - .2) : H * (Math.random() * 1.3 - .5), wait: 0, every: 1 + (Math.random() * 3 | 0) });
      }
      for (var k = 0; k < (small ? 70 : 40); k++) step();   /* start with trails already on screen */
    }
    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (now - last < 48) return;
      last = now;
      step();
    }
    function step() {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, ' + fade + ')';
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
      ctx.font = (small ? '600 ' : '500 ') + fs + 'px ui-monospace, "Cascadia Mono", Consolas, monospace';
      for (var i = 0; i < cols.length; i++) {
        var c = cols[i];
        if (c.wait-- > 0) continue;
        c.wait = c.every;
        c.y += fs;
        if (c.y > 0) {
          ctx.fillStyle = Math.random() < .1 ? 'rgba(223, 232, 251, .95)' : 'rgba(88, 122, 188, ' + (alphaMin + Math.random() * (1 - alphaMin)).toFixed(2) + ')';
          ctx.fillText(RAIN_GLYPHS.charAt(Math.random() * RAIN_GLYPHS.length | 0), i * fs, c.y);
        }
        if (c.y > H + fs && Math.random() > respawn) { c.y = -Math.random() * H * (small ? .25 : .4); c.every = 1 + (Math.random() * 3 | 0); }
      }
    }
    function run() { if (!raf && seen && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } }
    function halt() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    size();
    window.addEventListener('resize', function () { if (Math.abs(hero.clientWidth - W) > 40 || Math.abs(hero.clientHeight - H) > 120) size(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { seen = en[0].isIntersecting; if (seen) run(); else halt(); }).observe(hero);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) halt(); else run(); });
    run();
    cv.classList.add('is-on');
  }

  /* Project cards: a soft blue light follows the pointer. */
  function cardGlow() {
    var box = $('#cards');
    if (!box || !window.matchMedia('(hover: hover)').matches) return;
    box.addEventListener('pointermove', function (e) {
      var c = e.target.closest('.card');
      if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  function nameSwap() {
    var el = $('#heroLive'), A = C.meta.name, B = C.meta.alias, cur = A, timer = 0, raf = 0;
    var POOL = 'ABCDEFGHJKLNOPRSTUVXYZabcdefghijklnopqrstuvxyz';   /* no very wide letters: less jitter */
    el.textContent = A;
    if (reduceMotion.matches || !B) return;

    function hold() { timer = setTimeout(scramble, cur === A ? 7000 : 4000); }
    function scramble() {
      var from = cur, to = cur === A ? B : A, n = Math.max(from.length, to.length), settle = [], t0 = performance.now(), last = 0, i;
      for (i = 0; i < n; i++) settle[i] = (i / n) * 0.55 + Math.random() * 0.4;   /* when each letter lands */
      (function frame(now) {
        var k = (now - t0) / 900, out = '', ch;
        if (k >= 1) { cur = to; el.textContent = to; raf = 0; hold(); return; }
        if (now - last > 45) {          /* about 22 changes per second */
          last = now;
          for (i = 0; i < n; i++) {
            ch = to.charAt(i);
            out += k >= settle[i] ? ch : (ch === ' ' || (!ch && from.charAt(i) === ' ') ? ' ' : POOL.charAt(Math.floor(Math.random() * POOL.length)));
          }
          el.textContent = out;
        }
        raf = requestAnimationFrame(frame);
      })(t0);
    }
    document.addEventListener('visibilitychange', function () {
      clearTimeout(timer);
      if (raf) { cancelAnimationFrame(raf); raf = 0; el.textContent = cur; }
      if (!document.hidden) hold();
    });
    hold();
  }

  /* Header: "Arcane Coder" scrambles into "AI Engineer" and back, like the name in the hero.
     The live text is positioned over two invisible copies of both words, so the header never moves. */
  function brandSwap() {
    var el = $('#navLive'), POOL = 'ABCDEFGHJKLNOPRSTUVXYZabcdefghijklnopqrstuvxyz', cur = 0, timer = 0, raf = 0;
    var words = function () { return [t(C.meta.alias), t(C.meta.alt)]; };
    el.textContent = words()[0];
    if (reduceMotion.matches) return;
    function hold() { timer = setTimeout(run, cur === 0 ? 5000 : 4000); }
    function run() {
      var w = words(), from = w[cur], to = w[1 - cur], n = Math.max(from.length, to.length), settle = [], t0 = performance.now(), last = 0, i;
      for (i = 0; i < n; i++) settle[i] = (i / n) * 0.55 + Math.random() * 0.4;
      (function frame(now) {
        var k = (now - t0) / 900, out = '', ch;
        if (k >= 1) { cur = 1 - cur; el.textContent = to; raf = 0; hold(); return; }
        if (now - last > 45) {
          last = now;
          for (i = 0; i < n; i++) {
            ch = to.charAt(i);
            out += k >= settle[i] ? ch : (ch === ' ' || ch === '-' ? ch : POOL.charAt(Math.floor(Math.random() * POOL.length)));
          }
          el.textContent = out;
        }
        raf = requestAnimationFrame(frame);
      })(t0);
    }
    document.addEventListener('visibilitychange', function () {
      clearTimeout(timer);
      if (raf) { cancelAnimationFrame(raf); raf = 0; el.textContent = words()[cur]; }
      if (!document.hidden) hold();
    });
    hold();
  }

  /* Header link of the section on screen, and the back-to-top button. Runs once per frame at most. */
  var SPY = { cur: '', raf: 0 };
  function spy() {
    SPY.raf = 0;
    var line = NAV_H + window.innerHeight * 0.3, on = '';
    NAV_IDS.forEach(function (p) {
      var el = document.getElementById(p[0]);
      if (!el || el.hidden) return;
      var r = el.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) on = p[0];
    });
    if (on !== SPY.cur) {
      SPY.cur = on;
      $$('#navLinks a').forEach(function (a) {
        if (a.getAttribute('data-spy') === on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    }
    /* On narrow screens the pinned 3D sections keep their text at the bottom: the button steps aside there. */
    var pinned = window.innerWidth < 900 && (on === 'capas' || on === 'recorrido');
    $('#toTop').classList.toggle('is-on', window.scrollY > window.innerHeight * 0.9 && !pinned && !$('#contenido').hidden);
  }
  function queueSpy() { if (!SPY.raf) SPY.raf = requestAnimationFrame(spy); }

  /* ============================ 5. Quick view ============================ */

  function renderCV() {
    var cv = C.cv, U = C.ui.cv;
    var contacts = contactItems().map(function (c) {
      return '<li><a href="' + esc(c.url) + '">' + esc(c.value) + '</a></li>';
    }).join('');
    var li = function (x) { return '<li>' + T(x) + '</li>'; };

    $('#cv').innerHTML =
      '<div class="cv__sheet">' +
        '<header class="cv__head"><div>' +
          '<h1>' + T(C.meta.name) + '</h1>' +
          '<p>' + T(C.hero.line) + '</p>' +
          '<p class="cv__facts">' + C.about.facts.map(function (f) { return T(f.cv || f.v); }).join(' · ') + '</p>' +
        '</div><div class="cv__side"><ul class="cv__contact">' + contacts + '</ul>' +
          '<p class="cv__actions"><button class="btn btn--dark btn--sm" type="button" id="printBtn">' + T(U.print) + '</button></p>' +
        '</div></header>' +
        '<div class="cv__grid">' +
            '<section><h2>' + T(U.summary) + '</h2><p>' + T(cv.summary) + '</p></section>' +
            '<section><h2>' + T(U.highlights) + '</h2><ul class="cv__list">' + cv.highlights.map(li).join('') + '</ul></section>' +
            '<section><h2>' + T(U.experience) + '</h2><ul class="cv__xp">' + C.experience.items.map(function (x) {
              return '<li><span><b>' + T(x.org) + '</b> · ' + T(x.role) + '</span><em>' + T(x.period) + '</em></li>';
            }).join('') + '</ul></section>' +
            '<section><h2>' + T(U.projects) + '</h2><ul class="cv__proj">' + C.projects.items.map(function (p) {
              return '<li><b>' + T(p.name) + '</b> ' + T(p.short) + '</li>';
            }).join('') + '</ul></section>' +
            '<section><h2>' + T(U.skills) + '</h2><dl class="cv__dl">' + C.skills.groups.map(function (g) {
              return '<div><dt>' + T(g.name) + '</dt><dd>' + g.items.map(T).join(', ') + '</dd></div>';
            }).join('') + '</dl></section>' +
            '<section><h2>' + T(U.education) + '</h2><ul class="cv__edu">' + C.about.education.filter(function (e) { return !e.course; }).concat(C.about.education.filter(function (e) { return e.course; })).map(function (e) {
              return '<li><em>' + T(e.year) + '</em><span>' + T(e.name) + ' <i>· ' + T(e.org) + '</i></span></li>';
            }).join('') + '</ul></section>' +
        '</div>' +
      '</div>';
    $('#printBtn').addEventListener('click', function () { window.print(); });
  }

  /* The address decides the mode: …#cv shows the Quick view, anything else the portfolio. */
  function applyRoute(initial) {
    var isCV = location.hash === '#cv';
    document.body.classList.toggle('is-cv', isCV);
    $('#contenido').hidden = isCV;
    $('#cv').hidden = !isCV;
    var q = $('#quickBtn');
    q.href = isCV ? '#inicio' : '#cv';
    q.textContent = t(isCV ? C.ui.nav.full : C.ui.nav.quick);
    var q2 = $('#navExtra .nav__quick');
    if (q2) { q2.href = q.href; q2.textContent = q.textContent; }
    queueSpy();
    closeMenu();
    if (isCV) { if (initial !== true) window.scrollTo(0, 0); return; }
    onResize();                         /* the scene has no size while the portfolio is hidden */
    if (initial === true) return;
    var target = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
  }

  /* ========================== 6. Boot and events ========================= */

  var revealer = null, firstRender = true;

  /* Entrance animation: fade and slide once, when a block enters the viewport. */
  function setupReveal() {
    var items = $$('.reveal');
    if (reduceMotion.matches || !('IntersectionObserver' in window) || !firstRender) {
      items.forEach(function (el) { el.classList.add('in'); });
      if (reduceMotion.matches) document.documentElement.classList.remove('anim');
      return;
    }
    document.documentElement.classList.add('anim');
    revealer = revealer || new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); revealer.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { revealer.observe(el); });
  }

  function closeMenu() {
    $('#nav').classList.remove('is-menu');
    $('#menuBtn').setAttribute('aria-expanded', 'false');
  }

  /* Runs one renderer. If it fails, the rest of the page still renders and the console
     says which one broke, e.g. "[portfolio] renderProjects failed: ...". */
  function safe(name, fn) {
    try { fn(); } catch (e) { console.error('[portfolio] ' + name + ' failed:', e); }
  }

  function renderAll() {
    safe('renderStatic', renderStatic);
    safe('renderHero', renderHero);
    safe('renderHood', renderHood);
    safe('renderExperience', renderExperience);
    safe('renderSkills', renderSkills);
    safe('renderProjects', renderProjects);
    safe('countUp', countUp);
    safe('renderLists', renderLists);
    safe('renderNav', renderNav);           /* after the lists: the menu leaves out sections that are hidden */
    safe('renderServices', renderServices);
    safe('renderAbout', renderAbout);
    safe('renderContact', renderContact);
    safe('renderCV', renderCV);
    safe('renderLoop', renderLoop);
    safe('setupReveal', setupReveal);
    safe('applyRoute', function () { applyRoute(true); });
    firstRender = false;
  }

  function setLang(next) {
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* not available: the choice lasts for this visit */ }
    renderAll();
  }

  $$('#lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });
  $('#menuBtn').addEventListener('click', function () {
    var open = $('#nav').classList.toggle('is-menu');
    this.setAttribute('aria-expanded', String(open));
  });
  $('#navPanel').addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  $('#toTop').addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  });
  /* Experience: show or hide the rest of a job's points (in place, so nothing re-renders). */
  $('#timeline').addEventListener('click', function (e) {
    var b = e.target.closest('.tl__more');
    if (!b) return;
    var open = b.getAttribute('aria-expanded') !== 'true';
    $$('li', b.previousElementSibling).forEach(function (li, j) { if (j >= XP_SHOW) li.hidden = !open; });
    b.setAttribute('aria-expanded', String(open));
    b.textContent = open ? t(C.ui.less) : t(C.ui.more).replace('{n}', b.getAttribute('data-n'));
  });
  setupHood();
  function openShot(pi, i) {
    var d = lightbox();
    LB.p = pi;
    lbShow(i);
    if (d.showModal) { if (!d.open) d.showModal(); } else d.setAttribute('open', '');
  }
  $('#cards').addEventListener('click', function (e) {
    var m = e.target.closest('[data-d]');
    if (m) { openSheet(+m.getAttribute('data-d')); return; }
    var b = e.target.closest('.shot');
    if (b) openShot(+b.getAttribute('data-p'), +b.getAttribute('data-i'));
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMenu(); closeLoopPops(); } });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.lpanel__pill');
    if (!b) { if (!e.target.closest('.lpanel__pop')) closeLoopPops(); return; }
    closeLoopPops(b);
    b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'));
  });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  window.addEventListener('load', onResize);              /* fonts and layout are final here */
  window.addEventListener('hashchange', applyRoute);
  var onMotionChange = function () { renderLoop(); setupReveal(); };
  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', onMotionChange);

  renderAll();
  loadPhoto();
  nameSwap();
  heroRain();
  cardGlow();
  brandSwap();
  queueSpy();
  /* Inside Claude's artifact viewer a plain download link does nothing, so the CV goes through
     its downloads capability there. On the real site there is no window.claude: the link just works. */
  var DL = null;
  if (window.claude && typeof window.claude.use === 'function') {
    window.claude.use('downloads').then(function (ns) { DL = ns; }, function () {});
  }
  $('#cvBtn').addEventListener('click', function (e) {
    if (!DL) return;
    e.preventDefault();
    var href = this.getAttribute('href'), name = href.split('/').pop();
    fetch(href).then(function (r) { return r.blob(); })
      .then(function (blob) { return DL.save({ filename: name, data: blob }); })
      .catch(function () {});
  });
})();
