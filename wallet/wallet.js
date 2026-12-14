// Crypto wallet guide: menu, RU/EN switch, day/night theme, screenshot zoom.
(function () {
  var LANGS = ['ru', 'en'];

  function savedLang() {
    var fromUrl = new URLSearchParams(location.search).get('lang');
    var l = fromUrl;
    if (!l) { try { l = localStorage.getItem('lang'); } catch (e) {} }
    if (l === 'uk') return 'ru';           // Ukrainian readers get the Russian version
    return LANGS.indexOf(l) !== -1 ? l : 'ru';
  }

  var MENU = {
    title: { ru: 'Криптокошелёк', en: 'Crypto wallet' },
    items: [
      { href: 'index.html', ru: '1. Регистрация', en: '1. Sign-up' },
      { href: 'security.html', ru: '2. Верификация', en: '2. Verification' },
      { href: 'deposit.html', ru: '3. Получение оплаты', en: '3. Getting paid' },
      { href: 'withdraw.html', ru: '4. Вывод на карту', en: '4. Withdraw to card' }
    ],
    back: { href: '../chapter2.html#money', ru: '← Назад к обучению', en: '← Back to training' }
  };
  var FLAGS = [
    { code: 'ru', flag: '🇷🇺', label: 'RU', title: 'Русский' },
    { code: 'en', flag: '🇬🇧', label: 'EN', title: 'English' }
  ];
  var current = location.pathname.split('/').pop() || 'index.html';

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) n.setAttribute(k, attrs[k]);
    (children || []).forEach(function (c) { n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function multi(obj) { return LANGS.map(function (l) { return el('span', { 'data-lang': l }, [obj[l]]); }); }

  function buildSidebar() {
    var side = document.getElementById('sidebar');
    var logo = el('a', { href: '../index.html', 'class': 'logo' });
    logo.appendChild(el('div', { 'class': 'logo-word' }, [el('span', { 'class': 'd' }, ['LOVE']), el('span', { 'class': 'rest' }, ['HUNTER'])]));
    logo.appendChild(el('span', { 'class': 'logo-sub' }, multi(MENU.title)));
    side.appendChild(logo);
    var ul = el('ul');
    MENU.items.forEach(function (it) {
      ul.appendChild(el('li', current === it.href ? { 'class': 'active' } : {}, [el('a', { href: it.href }, multi(it))]));
    });
    side.appendChild(ul);
    side.appendChild(el('a', { href: MENU.back.href, 'class': 'back-btn' }, multi(MENU.back)));
  }

  function buildTopBar() {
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

  function setLang(code) {
    document.documentElement.lang = code;
    try { localStorage.setItem('lang', code); } catch (e) {}
    document.querySelectorAll('.lang-bar .seg button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-code') === code);
    });
    var t = document.body.getAttribute('data-title-' + code);
    if (t) document.title = t;
  }

  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('theme', t); } catch (e) {}
    var tb = document.getElementById('theme-btn');
    if (tb) { tb.textContent = t === 'dark' ? '☀️' : '🌙'; tb.title = t === 'dark' ? 'Day mode' : 'Night mode'; }
  }

  function buildZoom() {
    var modal = el('div', { id: 'zoom' }, [el('img', { alt: '' })]);
    modal.addEventListener('click', function () { modal.classList.remove('open'); });
    document.body.appendChild(modal);
    document.querySelectorAll('.screenshot').forEach(function (img) {
      img.addEventListener('click', function () { modal.querySelector('img').src = img.src; modal.classList.add('open'); });
    });
  }

  buildSidebar();
  buildTopBar();
  buildZoom();
  setLang(savedLang());
  setTheme(document.documentElement.getAttribute('data-theme') || 'light');
})();
