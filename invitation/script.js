/* ==========================================================
   Eugenia & Francisco — invitación
   Sin dependencias. Todo vanilla.
   ========================================================== */
(function () {
  'use strict';

  /* ---------- Menú mobile ---------- */
  var nav = document.getElementById('nav');
  var toggle = document.getElementById('navToggle');
  var menu = document.getElementById('navMenu');

  function closeMenu() {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
  }

  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });

  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') closeMenu();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  /* ---------- Nav con fondo al scrollear ---------- */
  function onScroll() {
    nav.classList.toggle('is-stuck', window.scrollY > window.innerHeight * 0.6);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Cuenta regresiva ----------
     06/03/2027 18:00 hora de Argentina (UTC-3) = 21:00 UTC */
  var FECHA = Date.UTC(2027, 2, 6, 21, 0, 0);
  var box = document.getElementById('countdown');
  var msg = document.getElementById('countdownMsg');
  var units = {
    dias: box.querySelector('[data-unit="dias"]'),
    horas: box.querySelector('[data-unit="horas"]'),
    minutos: box.querySelector('[data-unit="minutos"]'),
    segundos: box.querySelector('[data-unit="segundos"]')
  };

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function tick() {
    var falta = FECHA - Date.now();

    if (falta <= 0) {
      box.hidden = true;
      msg.hidden = false;
      clearInterval(timer);
      return;
    }

    var seg = Math.floor(falta / 1000);
    units.dias.textContent = Math.floor(seg / 86400);
    units.horas.textContent = pad(Math.floor(seg / 3600) % 24);
    units.minutos.textContent = pad(Math.floor(seg / 60) % 60);
    units.segundos.textContent = pad(seg % 60);
  }

  var timer = setInterval(tick, 1000);
  tick();

  /* ---------- Formulario todavía no cargado ---------- */
  var rsvp = document.getElementById('rsvpBtn');
  var rsvpAviso = document.getElementById('rsvpAviso');

  if (rsvp && rsvp.hasAttribute('data-pendiente')) {
    rsvp.removeAttribute('target');
    rsvp.addEventListener('click', function (e) {
      e.preventDefault();
      rsvpAviso.hidden = false;
    });
  }

  /* ---------- Copiar alias ---------- */
  var copyBtn = document.getElementById('copyAlias');
  var alias = document.getElementById('aliasValue').textContent.trim();

  copyBtn.addEventListener('click', function () {
    function ok() {
      copyBtn.textContent = '¡Copiado!';
      copyBtn.classList.add('is-done');
      setTimeout(function () {
        copyBtn.textContent = 'Copiar';
        copyBtn.classList.remove('is-done');
      }, 2000);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(alias).then(ok, fallback);
    } else {
      fallback();
    }

    // Safari viejo / http: seleccionamos el texto para copiar a mano
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = alias;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); ok(); } catch (err) { /* nada */ }
      document.body.removeChild(ta);
    }
  });

  /* ---------- Fotos del hero: rotan con fundido ---------- */
  (function () {
    var slides = document.querySelectorAll('#heroMedia .hero__slide');
    if (slides.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var actual = 0;
    setInterval(function () {
      if (document.hidden) return;
      slides[actual].classList.remove('is-active');
      actual = (actual + 1) % slides.length;
      slides[actual].classList.add('is-active');
    }, 5500);
  })();

  /* ---------- Aparecer al scrollear ---------- */
  var reveals = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

  reveals.forEach(function (el, i) {
    el.style.transitionDelay = (i % 3) * 90 + 'ms';
    io.observe(el);
  });
})();
