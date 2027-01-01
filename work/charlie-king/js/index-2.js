(() => {
 const f = document.getElementById('quote-form'), t = document.getElementById('thanks');
 f.addEventListener('submit', async e => {
  e.preventDefault(); const b = f.querySelector('button'); b.disabled = true;
  try {
   const r = await fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
   if (!r.ok) throw new Error();
   f.hidden = true; t.style.display = 'block';
  } catch { b.textContent = 'Sorry, something went wrong. Please call instead.'; }
  finally { b.disabled = false; }
 });
})();
