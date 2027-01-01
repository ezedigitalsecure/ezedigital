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
     form.reset(); form.hidden = true; message.style.display = 'block';
   } catch (error) {
     alert('Your message could not be sent. Please try again.');
   } finally { button.disabled = false; }
 });
})();
