(() => {
 if (!('IntersectionObserver' in window)) return;
 document.documentElement.classList.add('js');
 const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } }), { threshold: .12 });
 document.querySelectorAll('.card,.photo,.why div,.big-call').forEach((el, i) => { el.classList.add('rise'); o.observe(el); });
 document.querySelectorAll('.rise').forEach(el => el.addEventListener('transitionend', () => el.classList.contains('in') && el.classList.remove('rise', 'in'), { once: true }));
})();
