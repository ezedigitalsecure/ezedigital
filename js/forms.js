// Sends any form marked data-send, then shows its thank-you message. Also fills in the course on the Academy quote form.
(() => {
  document.querySelectorAll('form[data-send]').forEach(form => {
    const thanks = form.nextElementSibling, button = form.querySelector('[type="submit"]');
    const error = document.createElement('p');
    error.className = 'err'; error.setAttribute('role', 'alert'); error.hidden = true; form.append(error);
    form.addEventListener('submit', async event => {
      event.preventDefault();
      button.disabled = true; error.hidden = true;
      try {
        const reply = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!reply.ok) throw new Error('not sent');
        form.reset(); form.hidden = true; thanks.hidden = false; thanks.focus();
      } catch (e) {
        error.textContent = 'Sorry, that didn\u2019t send. Please try again, or email secure@ezedigital.co.uk.'; error.hidden = false;
      } finally { button.disabled = false; }
    });
  });
  const course = document.getElementById('course');
  if (course) document.querySelectorAll('[data-course]').forEach(a => a.addEventListener('click', () => { course.value = a.dataset.course; }));
  const open = () => { const d = location.hash && document.getElementById(location.hash.slice(1)); if (d && d.tagName === 'DETAILS') { d.open = true; d.scrollIntoView(); } };
  addEventListener('hashchange', open); open();
})();
