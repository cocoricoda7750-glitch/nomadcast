/* motion.js: homepage motion (2026-12-13). Adds classes and small extra elements only; never changes existing text (lang.js translates by Korean HTML). */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var BAND = {
    ko: ['PC 없이', '휴대폰 하나로 유튜브 라이브', '방송 테마 12종', 'GPS 지도·주행 거리', '배달 카운트', '채팅 읽어주기', '채팅 효과', '화면전환 모드', '액션캠 연결'],
    en: ['No PC needed', 'Go live on YouTube from your phone', '12 stream themes', 'GPS map & distance', 'Delivery counter', 'Chat read-aloud', 'Chat effects', 'Privacy shield', 'Action cam support'],
    ja: ['PC不要', 'スマホひとつでYouTubeライブ', '配信テーマ12種', 'GPSマップ・走行距離', '配達カウント', 'チャット読み上げ', 'チャットエフェクト', '画面切り替えモード', 'アクションカム対応']
  };
  function lang() { var l = (document.documentElement.lang || 'ko').slice(0, 2); return BAND[l] ? l : 'ko'; }

  function band() {
    var hero = document.querySelector('.hero'); if (!hero || document.querySelector('.mo-band')) return;
    var words = BAND[lang()], one = words.map(function (w) { return '<span>' + w + '</span><b>✦</b>'; }).join('');
    var d = document.createElement('div'); d.className = 'mo-band'; d.setAttribute('aria-hidden', 'true'); d.setAttribute('data-no-i18n', '');
    d.innerHTML = '<div class="mo-track">' + one + one + '</div>';
    hero.appendChild(d);
  }

  function heroLive() {
    var shot = document.querySelector('.hero .shot'); if (!shot) return;
    var rec = document.createElement('div'); rec.className = 'mo-rec'; rec.setAttribute('aria-hidden', 'true'); rec.innerHTML = '<i></i>LIVE';
    var react = document.createElement('div'); react.className = 'mo-react'; react.setAttribute('aria-hidden', 'true');
    shot.appendChild(rec); shot.appendChild(react);
    if (reduce) return;
    var EMO = ['❤️', '👍', '🤣', '🎉', '🔥', '👏', '😍', '🛵'];
    function pop() {
      if (document.hidden) return;
      var s = document.createElement('span'); s.textContent = EMO[Math.floor(Math.random() * EMO.length)];
      s.style.setProperty('--dx', (Math.random() * 40 - 20) + 'px'); s.style.fontSize = (20 + Math.random() * 14) + 'px';
      react.appendChild(s); setTimeout(function () { s.remove(); }, 3700);
    }
    setInterval(pop, 700);
  }

  function reveal() {
    var sel = '.stat, section h2, section .sub, .node, .f, .th, .ph, .steps > *, .price > *, .status > *, #actioncam .img, .ai .fr';
    var els = Array.prototype.slice.call(document.querySelectorAll(sel));
    // stagger items that sit in the same grid
    var groups = new Map();
    els.forEach(function (el) { var p = el.parentNode, n = groups.get(p) || 0; groups.set(p, n + 1); el.style.transitionDelay = Math.min(n, 8) * 0.07 + 's'; el.style.setProperty('--d', (Math.min(n, 8) * 0.12) + 's'); el.classList.add('mo-in'); });
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('mo-on'); }); return; }
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target; el.classList.add('mo-on'); io.unobserve(el);
        if (el.classList.contains('th')) setTimeout(function () { el.classList.add('mo-shine'); setTimeout(function () { el.classList.remove('mo-shine'); }, 1200); }, 400 + parseFloat(el.style.transitionDelay || 0) * 1000);
        setTimeout(function () { el.style.transitionDelay = ''; }, 1500);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  function start() { try { band(); } catch (e) {} try { heroLive(); } catch (e) {} try { reveal(); } catch (e) {} }
  // lang.js swaps the text first; start after it so its HTML matching is not disturbed
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 0); });
  else setTimeout(start, 0);
})();
