(() => {
 const box = document.getElementById('dig'); if (!box) return;
 const holes = [...box.querySelectorAll('.hole')], say = document.getElementById('dig-say'), again = document.getElementById('dig-again'), prize = document.getElementById('prize'), tell = document.getElementById('worms');
 const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
 let at = -1, got = 0, missed = 0, timer = 0, back = 0;
 const down = () => { if (at >= 0) { holes[at].classList.remove('up'); holes[at].setAttribute('aria-label', 'Hole ' + (at + 1)); } at = -1; };
 const pop = i => { down(); at = i; holes[i].classList.remove('got'); holes[i].classList.add('up'); holes[i].setAttribute('aria-label', 'Worm in hole ' + (i + 1)); };
 const next = () => {
  clearTimeout(timer);
  let i; do i = Math.floor(Math.random() * holes.length); while (i === at || holes[i].classList.contains('got'));
  pop(i);
  if (!still && missed < 8) timer = setTimeout(() => { missed++; next(); }, 2400 - got * 150);
 };
 const lines = ['', 'Got one! Four to go.', 'Two! They\'re quick, these.', 'Three! You\'re good at this.', 'Four! One more...'];
 holes.forEach((h, i) => h.addEventListener('click', () => {
  if (i !== at) return;
  clearTimeout(timer); down(); h.classList.add('got'); setTimeout(() => h.classList.remove('got'), 450); got++; missed = 0;
  if (got < 5) { say.textContent = lines[got]; timer = setTimeout(next, 350); return; }
  say.textContent = 'All five! You won the golden shovel!'; tell.disabled = false; setTimeout(() => { prize.hidden = false; again.focus({ preventScroll: true }); }, 450);
 }));
 again.addEventListener('click', () => { plot.classList.remove('go'); void plot.offsetWidth; document.getElementById('winner').hidden = false; plot.classList.add('go'); plot.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }); setTimeout(() => plot.classList.remove('go'), 4600); if (matchMedia('(hover: hover)').matches) setTimeout(() => document.getElementById('n').focus({ preventScroll: true }), still ? 0 : 2400); clearTimeout(back); back = setTimeout(() => { got = missed = 0; prize.hidden = true; say.textContent = 'Tap a worm to start. Can you catch five?'; pop(1); }, 20000); });
 const plot = document.getElementById('plot'), dirt = plot.querySelector('.digging');
 dirt.insertBefore(prize.querySelector('svg').cloneNode(true), dirt.children[1]);
 dirt.querySelectorAll('i').forEach((c, i) => { c.style.setProperty('--k', i % 3); c.style.setProperty('--x', [-120, -70, 95, -150, 60, 130, -95, -40, 150][i] + 'px'); });
 pop(1);
})();
