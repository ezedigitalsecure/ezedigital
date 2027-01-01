// Site header: slim navy menu + moving banner (every page).
// Styles live in site-header.css. To change menu links or banner
// messages, edit the two lists below.
(() => {
  if (window.__ezeHeader) return;
  window.__ezeHeader = true;

  const links = [
    ['index.html', 'Home'],
    ['about.html', 'About'],
    ['services.html', 'Services'],
    ['websites.html', 'Websites'],
    ['website-check.html', 'Free Website Check'],
    ['academy.html', 'Academy'],
    ['blog.html', 'Blog'],
    ['free-guide.html', 'Free Guide'],
    ['client-portal.html', 'Client Portal'],
    ['student-portal.html', 'Student Portal'],
    ['contact.html', 'Contact', 'nav-cta']
  ];

  // Christmas: festive label until 3 Jan 2027, then back to normal automatically
  const xmas = new Date() < new Date('2027-01-03T00:00:00');
  const label = xmas
    ? '<div class="ticker-label xmas"><span class="ticker-bell" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="#FFD86B"><path d="M12 2a1.5 1.5 0 0 1 1.5 1.5v.6A6.5 6.5 0 0 1 18.5 10.5v4.2l1.8 2.3a.6.6 0 0 1-.5 1H4.2a.6.6 0 0 1-.5-1l1.8-2.3v-4.2A6.5 6.5 0 0 1 10.5 4.1v-.6A1.5 1.5 0 0 1 12 2zm-2.4 17.5h4.8a2.4 2.4 0 0 1-4.8 0z"/></svg></span><span class="txt">Happy New Year</span></div>'
    : '<div class="ticker-label"><span class="ticker-dot" aria-hidden="true"></span><span class="txt">Latest</span></div>';
  if (xmas) document.documentElement.classList.add('is-xmas');
  const ticker = `<div class="ticker" role="region" aria-label="Latest from Eze Digital">${label}<div class="ticker-stage"><a href="free-guide.html"><b>Free guide</b> Could your business get its files back? <span class="go">Get the 5-Minute Backup Check →</span></a><a href="services.html"><b>£99</b> Cyber Health Check: know where you stand, in plain English <span class="go">Find out more →</span></a><a href="blog-take-your-website-to-the-next-level.html"><b>New blog</b> Already got a website? Let\'s take it to the next level <span class="go">Read →</span></a><a href="websites.html"><b>Free</b> See your new homepage before you pay a penny <span class="go">Get my preview →</span></a><a href="academy.html"><b>Academy</b> Practical cyber training for you and your team <span class="go">See courses →</span></a></div></div>`;

  const current = location.pathname.split('/').pop() || 'index.html';
  const navLinks = links.map(([href, label, cls]) => {
    const here = href === current || (current.startsWith('blog-') && href === 'blog.html');
    return `<a href="${href}"${cls ? ` class="${cls}"` : ''}${here ? ' aria-current="page"' : ''}>${label}</a>`;
  }).join('');

  const top = document.createElement('div');
  top.className = 'site-top';
  top.innerHTML =
    `<nav class="site-nav" aria-label="Main menu">` +
      `<a class="site-nav-logo" href="index.html" aria-label="Eze Digital home"><img src="logo-header.png" alt="Eze Digital, Secure &amp; Evolve" width="61" height="40" decoding="async"></a>` +
      `<button class="nav-toggle" type="button" aria-controls="site-nav-links" aria-expanded="false" aria-label="Open menu"><span></span><span></span><span></span></button>` +
      `<div class="site-nav-links" id="site-nav-links">${navLinks}</div>` +
    `</nav>` + ticker;

  document.querySelectorAll('.ticker').forEach(el => el.remove());
  document.body.prepend(top);
  const skip = document.querySelector('.skip'); // keep the skip link first for keyboard users
  if (skip) document.body.prepend(skip);

  const button = top.querySelector('.nav-toggle');
  const menu = top.querySelector('.site-nav-links');
  const setOpen = open => {
    menu.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  button.addEventListener('click', e => { e.stopPropagation(); setOpen(!menu.classList.contains('open')); });
  document.addEventListener('click', e => { if (!top.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
})();

/* Keeps the year in the footer up to date by itself */
(() => {
  const box = document.getElementById('footer-placeholder');
  const set = () => document.querySelectorAll('.yr').forEach(e => { const y = String(new Date().getFullYear()); if (e.textContent !== y) e.textContent = y; });
  if (box) new MutationObserver(set).observe(box, { childList: true });
  set();
})();
