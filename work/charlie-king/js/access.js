// Accessibility: a button that stops everything that moves, for people who find movement distracting or unwell-making.
(function () {
  var root = document.documentElement, KEY = 'stop-moving', btn;
  function saved() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function forever(a) { return a.effect && a.effect.getTiming().iterations === Infinity; }
  function moving() { return document.getAnimations ? document.getAnimations().filter(forever) : []; }
  function still() { return root.classList.contains('still'); }
  function apply(on) {
    root.classList.toggle('still', on);
    moving().forEach(function (a) { on ? a.pause() : a.play(); });
    document.querySelectorAll('video').forEach(function (v) {
      if (on) { if (!v.paused && !v.controls) { v.dataset.was = '1'; v.pause(); } }
      else if (v.autoplay || v.dataset.was) { v.play().catch(function () {}); }
    });
    if (btn) {
      btn.setAttribute('aria-pressed', String(on));
      btn.title = on ? 'Movement is stopped. Press to start it again' : 'Stop things moving';
    }
  }
  document.addEventListener('animationstart', function () { if (still()) moving().forEach(function (a) { a.pause(); }); }, true);
  document.addEventListener('play', function (e) { if (still() && e.target.muted && !e.target.controls) e.target.pause(); }, true);
  addEventListener('load', function () {
    setTimeout(function () {
      if (!moving().length && !document.querySelector('video[autoplay],video[muted]:not([controls]),[data-moves]')) return;
      btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'stop-moving'; btn.setAttribute('aria-label', 'Stop things moving');
      btn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor"><path class="a" d="M6 4h4v16H6zM14 4h4v16h-4z"/><path class="b" d="M7 4l13 8-13 8z"/></svg>';
      btn.addEventListener('click', function () {
        var on = !still(); apply(on);
        try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) {}
      });
      var skip = document.querySelector('.skip');
      if (skip) skip.after(btn); else document.body.prepend(btn);
      apply(saved());
    }, 300);
  });
})();
