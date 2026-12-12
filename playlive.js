/* NomadCast launch switch (1.41.0). The server's public-config says playLive:true once env PLAY_LIVE=1 is set on launch day.
 * Then every [data-soon] ('coming soon to Google Play') is hidden and every [data-live] ('get it on Google Play') is shown.
 * Off, offline or any error = the 'coming soon' texts stay. */
(function () {
  'use strict';
  var API = 'https://api.nomadcast.app/api/public-config';
  function apply(d) {
    if (!d || d.playLive !== true) return;
    var url = /^https:\/\/play\.google\.com\//.test(d.playUrl || '') ? d.playUrl : null, i, e;
    e = document.querySelectorAll('[data-soon]'); for (i = 0; i < e.length; i++) e[i].hidden = true;
    e = document.querySelectorAll('[data-live]'); for (i = 0; i < e.length; i++) e[i].hidden = false;
    if (url) { e = document.querySelectorAll('a[data-play]'); for (i = 0; i < e.length; i++) e[i].setAttribute('href', url); }
    document.documentElement.classList.add('play-live');
  }
  try { fetch(API, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(apply, function () {}); } catch (x) {}
  window.NC_PLAYLIVE = apply;
})();
