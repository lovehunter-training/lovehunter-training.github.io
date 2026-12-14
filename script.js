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
      { href: 'index.html', ru: '1. Введение', uk: '1. Вступ', en: '1. Introduction' },
      { href: 'chapter2.html', ru: '2. Услуги и расценки', uk: '2. Послуги та розцінки', en: '2. Services & Rates' },
      { href: 'chapter3.html', ru: '3. Рассылки и аудитория', uk: '3. Розсилки та аудиторія', en: '3. Mailings & Audience' },
      { href: 'chapter4.html', ru: '4. История на анкете', uk: '4. Історія на анкеті', en: '4. Profile Story' },
      { href: 'chapter5.html', ru: '5. Работа с мужчинами', uk: '5. Робота з чоловіками', en: '5. Working with Men' },
      { href: 'chapter6.html', ru: '6. Работа с ИИ', uk: '6. Робота з ШІ', en: '6. Working with AI' },
      { href: 'chapter7.html', ru: '7. Задания', uk: '7. Завдання', en: '7. Assignments' }
    ],
    forbidden: { href: 'forbidden.html', ru: '⛔ Что запрещено', uk: '⛔ Що заборонено', en: '⛔ What Is Forbidden' }
  };

  var FLAGS = [
    { code: 'ru', flag: '🇷🇺', label: 'RU', title: 'Русский' },
    { code: 'uk', flag: '🇺🇦', label: 'UA', title: 'Українська' },
    { code: 'en', flag: '🇬🇧', label: 'EN', title: 'English' }
  ];

  var current = location.pathname.split('/').pop() || 'index.html';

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
    var logo = el('a', { href: 'index.html', 'class': 'logo' });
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

  buildSidebar();
  buildLangBar();
  setLang(savedLang());
  setTheme(document.documentElement.getAttribute('data-theme') || 'light');
})();
