/* =========================================================
   main.js — tema, idioma, revelado al scroll
   Sin dependencias. Todo degrada bien si JS falla:
   el HTML ya viene en español y en modo claro.
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Almacenamiento tolerante a fallos ---------- */
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* modo privado */ } }
  };

  var root = document.documentElement;

  /* =======================================================
     1. Tema claro / oscuro
     ======================================================= */
  var THEME_KEY = 'cacl-theme';

  function systemPrefersDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#121110' : '#FCFBF9');
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(theme === 'dark'));
      var label = btn.querySelector('[data-theme-label]');
      if (label) label.textContent = theme === 'dark' ? 'Claro' : 'Oscuro';
    });
  }

  var savedTheme = store.get(THEME_KEY);
  applyTheme(savedTheme || (systemPrefersDark() ? 'dark' : 'light'));

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-theme-toggle]');
    if (!btn) return;
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    store.set(THEME_KEY, next);
    translateThemeLabel();
  });

  /* =======================================================
     2. Idioma ES / EN
     Cada nodo traducible lleva data-en="texto en inglés".
     El español vive en el HTML, así que sin JS se ve completo.
     ======================================================= */
  var LANG_KEY = 'cacl-lang';
  var currentLang = 'es';

  /* Reemplaza solo el primer nodo de texto real: así un enlace que
     contiene un <svg> conserva su ícono al cambiar de idioma. */
  function firstTextNode(el) {
    for (var i = 0; i < el.childNodes.length; i++) {
      var n = el.childNodes[i];
      if (n.nodeType === 3 && n.nodeValue.trim() !== '') return n;
    }
    return null;
  }

  function readText(el) {
    var node = firstTextNode(el);
    return node ? node.nodeValue.trim() : el.textContent.trim();
  }

  function writeText(el, text) {
    var node = firstTextNode(el);
    if (node) node.nodeValue = text;
    else el.textContent = text;
  }

  function applyLang(lang) {
    currentLang = lang;
    root.setAttribute('lang', lang);

    /* Texto plano (puede convivir con un ícono SVG hermano). */
    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (!el.dataset.es) el.dataset.es = readText(el);
      writeText(el, lang === 'en' ? el.dataset.en : el.dataset.es);
    });

    /* Texto con marcado interno (<code>, <em>, <strong>…). */
    document.querySelectorAll('[data-en-html]').forEach(function (el) {
      if (!el.dataset.esHtml) el.dataset.esHtml = el.innerHTML.trim();
      el.innerHTML = lang === 'en' ? el.dataset.enHtml : el.dataset.esHtml;
    });

    document.querySelectorAll('[data-en-aria]').forEach(function (el) {
      if (!el.dataset.esAria) el.dataset.esAria = el.getAttribute('aria-label') || '';
      el.setAttribute('aria-label', lang === 'en' ? el.dataset.enAria : el.dataset.esAria);
    });

    document.querySelectorAll('[data-en-title]').forEach(function (el) {
      if (!el.dataset.esTitle) el.dataset.esTitle = document.title;
      document.title = lang === 'en' ? el.dataset.enTitle : el.dataset.esTitle;
    });

    document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
      var label = btn.querySelector('[data-lang-label]');
      if (label) label.textContent = lang === 'en' ? 'ES' : 'EN';
      btn.setAttribute('aria-label', lang === 'en' ? 'Cambiar a español' : 'Switch to English');
    });

    translateThemeLabel();
  }

  function translateThemeLabel() {
    var isDark = root.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('[data-theme-label]').forEach(function (label) {
      if (currentLang === 'en') label.textContent = isDark ? 'Light' : 'Dark';
      else label.textContent = isDark ? 'Claro' : 'Oscuro';
    });
  }

  /* El español es el idioma por defecto: la mayor parte de quien
     revisa este sitio está en México. El botón EN queda a la vista. */
  applyLang(store.get(LANG_KEY) || 'es');

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-lang-toggle]');
    if (!btn) return;
    var next = currentLang === 'en' ? 'es' : 'en';
    applyLang(next);
    store.set(LANG_KEY, next);
  });

  /* =======================================================
     3. Encabezado con borde al hacer scroll
     ======================================================= */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* =======================================================
     4. Revelado progresivo
     ======================================================= */
  var revealables = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    revealables.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    revealables.forEach(function (el) { io.observe(el); });
  }

  /* =======================================================
     5. Año actual en el pie
     ======================================================= */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
