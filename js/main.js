/* Tanucci, Montella & Partners — script leggero, nessuna libreria esterna */
(function () {
  'use strict';

  /* --- Menu mobile ------------------------------------------------------ */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('menu-principale');

  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.visually-hidden').textContent = open ? 'Chiudi il menu' : 'Apri il menu';
    nav.classList.toggle('is-open', open);
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  /* --- Header con bordo sottile dopo lo scroll ------------------------ */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --- Fade-in leggero allo scroll ------------------------------------ */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* --- Voce di menu attiva in base alla sezione visibile -------------- */
  var links = document.querySelectorAll('.nav-list a[href^="#"]');
  if ('IntersectionObserver' in window && links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = map[entry.target.id];
        if (!link) return;
        if (entry.isIntersecting) {
          links.forEach(function (l) { l.removeAttribute('aria-current'); });
          link.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) spy.observe(section);
    });
  }

  /* --- Anno corrente nel footer --------------------------------------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* --- Modulo di contatto --------------------------------------------- */
  var form = document.querySelector('form[name="primo-contatto"]');
  if (!form) return;

  var status = form.querySelector('.form-status');
  var messages = {
    nome: 'Inserire nome e cognome.',
    email: 'Inserire un indirizzo email valido.',
    messaggio: 'Inserire una breve descrizione della richiesta.',
    privacy: 'Per inviare la richiesta è necessario il consenso al trattamento dei dati.'
  };

  function validateField(input) {
    var err = document.getElementById(input.id + '-err');
    var ok = input.checkValidity();
    input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (err) err.textContent = ok ? '' : messages[input.name] || 'Campo obbligatorio.';
    return ok;
  }

  var required = form.querySelectorAll('[required]');
  required.forEach(function (input) {
    input.addEventListener('blur', function () { validateField(input); });
    input.addEventListener('change', function () {
      if (input.getAttribute('aria-invalid') === 'true') validateField(input);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var firstInvalid = null;
    required.forEach(function (input) {
      if (!validateField(input) && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) {
      status.className = 'form-status is-error';
      status.textContent = 'Verificare i campi evidenziati.';
      firstInvalid.focus();
      return;
    }

    var button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    status.className = 'form-status';
    status.textContent = 'Invio in corso…';

    // Invio compatibile con Netlify Forms. Su altre piattaforme vedi README.
    var body = new URLSearchParams(new FormData(form)).toString();
    fetch(form.getAttribute('action') || '/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body
    }).then(function (res) {
      if (!res.ok) throw new Error(res.status);
      form.reset();
      status.className = 'form-status is-success';
      status.textContent = 'Grazie, abbiamo ricevuto la vostra richiesta. Vi ricontatteremo entro 48 ore lavorative.';
    }).catch(function () {
      status.className = 'form-status is-error';
      status.innerHTML = 'Non è stato possibile inviare il messaggio. È possibile scrivere direttamente a <a href="mailto:info@tanuccimontella.it">info@tanuccimontella.it</a>.';
    }).finally(function () {
      button.disabled = false;
    });
  });
})();
