// Shared menu, language switcher and language memory for every page.
(function () {
  var LANGS = ['ru', 'uk', 'en'];

  function savedLang() {
    var fromUrl = new URLSearchParams(location.search).get('lang');
    if (LANGS.indexOf(fromUrl) !== -1) return fromUrl;
    try {
      var s = localStorage.getItem('lang');
      if (LANGS.indexOf(s) !== -1) return s;
    } catch (e) {}
    return 'ru';
  }

  var MENU = {
    title: { ru: 'Обучение · 2026', uk: 'Навчання · 2026', en: 'Training · 2026' },
    items: [
      { href: 'day1.html', ru: 'День 1 — Основы, сайт и письма', uk: 'День 1 — Основи, сайт і листи', en: 'Day 1 — Basics, Site & Letters' },
      { href: 'day2.html', ru: 'День 2 — Анкета и рассылки', uk: 'День 2 — Анкета та розсилки', en: 'Day 2 — Profile & Mailings' },
      { href: 'day3.html', ru: 'День 3 — Правила и итог', uk: 'День 3 — Правила та підсумок', en: 'Day 3 — Rules & Final Check' },
      { href: 'ai.html', ru: '🤖 ИИ-ассистент', uk: '🤖 ШІ-асистент', en: '🤖 AI Assistant' },
      { href: 'wallet/index.html', ru: '💰 Криптокошелёк', uk: '💰 Криптогаманець', en: '💰 Crypto wallet' }
    ],
    forbidden: { href: 'forbidden.html', ru: '⛔ Что запрещено', uk: '⛔ Що заборонено', en: '⛔ What Is Forbidden' }
  };

  var FLAGS = [
    { code: 'ru', flag: '🇷🇺', label: 'RU', title: 'Русский' },
    { code: 'uk', flag: '🇺🇦', label: 'UA', title: 'Українська' },
    { code: 'en', flag: '🇬🇧', label: 'EN', title: 'English' }
  ];

  var current = location.pathname.split('/').pop() || 'day1.html';

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) n.setAttribute(k, attrs[k]);
    (children || []).forEach(function (c) { n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }

  function multi(obj, tag) {
    return LANGS.map(function (l) { return el(tag || 'span', { 'data-lang': l }, [obj[l]]); });
  }

  function buildSidebar() {
    var side = document.getElementById('sidebar');
    if (!side) return;
    side.innerHTML = '';
    var logo = el('a', { href: 'day1.html', 'class': 'logo' });
    var word = el('div', { 'class': 'logo-word' }, [el('span', { 'class': 'd' }, ['LOVE']), el('span', { 'class': 'rest' }, ['HUNTER'])]);
    var sub = el('span', { 'class': 'logo-sub' }, multi(MENU.title));
    logo.appendChild(word); logo.appendChild(sub);
    side.appendChild(logo);
    var ul = el('ul');
    MENU.items.forEach(function (it) {
      var a = el('a', { href: it.href }, multi(it));
      if (it.isNew) a.appendChild(el('span', { 'class': 'new-badge' }, ['NEW']));
      var li = el('li', current === it.href ? { 'class': 'active' } : {}, [a]);
      ul.appendChild(li);
    });
    side.appendChild(ul);
    var fb = el('a', { href: MENU.forbidden.href, 'class': 'forbidden-btn' + (current === MENU.forbidden.href ? ' active' : '') }, multi(MENU.forbidden));
    side.appendChild(fb);
  }

  function buildLangBar() {
    var bar = el('div', { 'class': 'lang-bar' });
    var seg = el('div', { 'class': 'seg' });
    FLAGS.forEach(function (f) {
      var b = el('button', { type: 'button', title: f.title, 'data-code': f.code }, [el('span', { 'class': 'flag' }, [f.flag]), f.label]);
      b.addEventListener('click', function () { setLang(f.code); });
      seg.appendChild(b);
    });
    bar.appendChild(seg);
    var tb = el('button', { type: 'button', 'class': 'theme-btn', id: 'theme-btn' });
    tb.addEventListener('click', function () {
      setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
    bar.appendChild(tb);
    document.body.insertBefore(bar, document.body.firstChild);
  }

  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('theme', t); } catch (e) {}
    var tb = document.getElementById('theme-btn');
    if (tb) {
      tb.textContent = t === 'dark' ? '☀️' : '🌙';
      tb.title = t === 'dark' ? 'Day mode' : 'Night mode';
    }
  }

  function setLang(code) {
    document.documentElement.lang = code;
    try { localStorage.setItem('lang', code); } catch (e) {}
    document.querySelectorAll('.lang-bar button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-code') === code);
    });
    var t = document.querySelector('[data-title-' + code + ']');
    if (t) document.title = t.getAttribute('data-title-' + code);
    // Language-specific links (videos)
    document.querySelectorAll('[data-href-' + code + ']').forEach(function (a) {
      a.setAttribute('href', a.getAttribute('data-href-' + code));
    });
  }


  function buildZoom() {
    var modal = document.createElement('div'); modal.id = 'zoom';
    var big = document.createElement('img'); big.alt = ''; modal.appendChild(big);
    function close() { modal.classList.remove('open'); document.body.style.overflow = ''; }
    modal.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.body.appendChild(modal);
    document.querySelectorAll('.main-content img').forEach(function (img) {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', function () { big.src = img.currentSrc || img.src; modal.classList.add('open'); document.body.style.overflow = 'hidden'; });
    });
  }

  buildSidebar();
  buildLangBar();
  buildZoom();
  setLang(savedLang());
  setTheme(document.documentElement.getAttribute('data-theme') || 'light');
})();
