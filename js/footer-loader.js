fetch('footer.html')
 .then(response => { if (!response.ok) throw new Error('Footer unavailable'); return response.text(); })
 .then(html => { const host = document.getElementById('footer-placeholder'); if (host) host.innerHTML = html; })
 .catch(error => console.error('Footer load error:', error));
