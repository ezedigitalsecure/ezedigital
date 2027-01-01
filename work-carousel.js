// Rotating "globe" carousel: the front site slides away to the left and the one on the right comes forward.
(function () {
  document.querySelectorAll('.wc').forEach(function (wc) {
    var stage = wc.querySelector('.wc-stage');
    var items = Array.prototype.slice.call(wc.querySelectorAll('.wc-item'));
    var n = items.length; if (n < 2) return;
    var names = n === 3 ? ['front', 'right', 'left'] : ['front', 'right'].concat(Array(Math.max(0, n - 3)).fill('back'), ['left']);
    var current = 0, timer = null, paused = false;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // invisible copy of one card keeps the stage the right height
    var spacer = document.createElement('div'); spacer.className = 'wc-spacer'; spacer.setAttribute('aria-hidden', 'true');
    spacer.innerHTML = '<div class="wc-frame"><div class="wc-bar"></div><div class="wc-ph"></div></div><h3>&nbsp;</h3><span>&nbsp;</span>';
    stage.insertBefore(spacer, stage.firstChild);

    var ctrl = document.createElement('div'); ctrl.className = 'wc-ctrl';
    ctrl.innerHTML = '<button class="wc-btn" type="button" aria-label="Previous website">&#8249;</button><div class="wc-dots"></div><button class="wc-btn" type="button" aria-label="Next website">&#8250;</button>';
    wc.appendChild(ctrl);
    var dots = ctrl.querySelector('.wc-dots');
    items.forEach(function (it, i) {
      var d = document.createElement('button'); d.type = 'button';
      d.setAttribute('aria-label', 'Show ' + (it.querySelector('h3') || {}).textContent);
      d.addEventListener('click', function () { go(i); restart(); });
      dots.appendChild(d);
    });

    function render() {
      items.forEach(function (it, i) {
        var pos = names[(i - current + n) % n];
        it.setAttribute('data-pos', pos);
        it.setAttribute('tabindex', pos === 'front' ? '0' : '-1');
        it.setAttribute('aria-hidden', pos === 'front' ? 'false' : 'true');
      });
      Array.prototype.forEach.call(dots.children, function (d, i) { d.setAttribute('aria-current', i === current ? 'true' : 'false'); });
    }
    function go(i) { current = (i + n) % n; render(); }
    function next() { go(current + 1); }
    function restart() { clearInterval(timer); if (!reduce && !paused) timer = setInterval(function () { if (!document.documentElement.classList.contains('still')) next(); }, 3200); }

    ctrl.children[0].addEventListener('click', function () { go(current - 1); restart(); });
    ctrl.children[2].addEventListener('click', function () { next(); restart(); });
    items.forEach(function (it, i) {
      it.addEventListener('click', function (e) { if (i !== current) { e.preventDefault(); go(i); restart(); } });
    });
    wc.addEventListener('mouseenter', function () { paused = true; clearInterval(timer); });
    wc.addEventListener('mouseleave', function () { paused = false; restart(); });
    wc.addEventListener('focusin', function () { paused = true; clearInterval(timer); });
    wc.addEventListener('focusout', function () { paused = false; restart(); });
    document.addEventListener('visibilitychange', function () { document.hidden ? clearInterval(timer) : restart(); });

    render(); restart();
  });
})();
