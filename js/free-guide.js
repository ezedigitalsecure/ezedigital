(() => {
 const form = document.getElementById('contact-form');
 const message = document.getElementById('thankYouMsg');
 if (!form || !message) return;
 form.addEventListener('submit', async event => {
   event.preventDefault();
   const button = form.querySelector('[type="submit"]');
   button.disabled = true;
   try {
     const response = await fetch(form.action, {
       method: 'POST', body: new FormData(form),
       headers: { Accept: 'application/json' }
     });
     if (!response.ok) throw new Error('Submission failed');
     form.reset(); form.hidden = true; message.style.display = 'block'; message.scrollIntoView({behavior:'smooth', block:'center'});
   } catch (error) {
     alert('Sorry, something went wrong. Please try again, or email secure@ezedigital.co.uk and we will send you the guide.');
   } finally { button.disabled = false; }
 });
})();
