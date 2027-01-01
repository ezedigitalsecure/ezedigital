(() => {
 const clips = document.querySelectorAll('.clip'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
 if (still || !('IntersectionObserver' in window)) { clips.forEach(v => v.controls = true); return; }
 const o = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting && !v.dataset.off) v.play().catch(() => { v.controls = true; }); else v.pause(); }), { threshold: .1 });
 clips.forEach(v => { o.observe(v); v.title = 'Click to stop or start'; v.addEventListener('click', () => { if (v.paused) { delete v.dataset.off; v.play(); } else { v.dataset.off = 1; v.pause(); } }); });
})();
