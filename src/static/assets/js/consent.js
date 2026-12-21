/* Urgences Débarras Brest : bandeau de cookies et mesure d'audience Microsoft Clarity.
   Clarity n'est chargé qu'après un accord. Sans réponse ou après un refus, rien n'est demandé à Microsoft.
   Le choix est gardé six mois sur l'appareil, et se modifie par le lien « Gérer les cookies » du pied de page. */
(function () {
  'use strict';
  var box = document.getElementById('ck');
  if (!box) return;
  var ID = box.getAttribute('data-clarity');
  var KEY = 'ud-cookies', KEEP_MS = 182 * 24 * 3600 * 1000;
  var opener = null, loaded = false;

  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY));
      if (c && (c.v === 'oui' || c.v === 'non') && Date.now() - c.t < KEEP_MS) return c.v;
    } catch (e) { /* stockage indisponible ou illisible : on redemande */ }
    return null;
  }
  function save(v) {
    try { localStorage.setItem(KEY, JSON.stringify({ v: v, t: Date.now() })); } catch (e) { /* navigation privée */ }
  }

  function load() {
    if (loaded) return;
    loaded = true;
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    /* Mesure d'audience seulement : le stockage publicitaire reste refusé */
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(ID);
    document.head.appendChild(s);
  }

  function forget() {
    var host = location.hostname.replace(/^www\./, '');
    ['_clck', '_clsk'].forEach(function (n) {
      ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
        document.cookie = n + '=; path=/; max-age=0' + d;
      });
    });
  }

  function show() { box.hidden = false; }
  function hide() {
    box.hidden = true;
    if (opener) { opener.focus(); opener = null; }
  }

  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ck]');
    if (!b) return;
    var v = b.getAttribute('data-ck');
    save(v);
    hide();
    if (v === 'oui') { load(); return; }
    if (loaded) {
      /* Accord retiré : Clarity s'arrête, ses cookies sont effacés, la page repart sans lui */
      window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
      window.clarity('stop');
      forget();
      location.reload();
      return;
    }
    forget();
  });

  [].forEach.call(document.querySelectorAll('[data-ck-open]'), function (b) {
    b.hidden = false;
    b.addEventListener('click', function () { opener = b; show(); box.focus(); });
  });

  var choice = read();
  if (choice === 'oui') load();
  else if (!choice) { forget(); show(); }
})();
