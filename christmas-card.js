/* Christmas card: shows once per visitor, 10am 25 December to midnight 28 December 2026 */
(function(){
  var now=Date.now(); if (now < Date.parse('2026-12-25T10:00:00Z') || now >= Date.parse('2026-12-29T00:00:00Z')) return;
  var KEY='christmas-card-2026';
  try { if (localStorage.getItem(KEY)) return; } catch(e){}
  function show(){
    var last=document.activeElement, w=document.createElement('div');
    w.setAttribute('role','dialog'); w.setAttribute('aria-modal','true'); w.setAttribute('aria-label','Merry Christmas from the King family');
    w.style.cssText='position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(8,6,4,.78);opacity:0;transition:opacity .35s';
    var box=document.createElement('div'); box.style.cssText='position:relative;line-height:0';
    var i=document.createElement('img'); i.src='christmas-card-2026.webp'; i.width=1080; i.height=1350;
    i.alt='Christmas card from the King family: Nicki and her three children in matching pyjamas with Father Christmas. Thank you for supporting our small family business this year. Here’s to a brilliant 2027.';
    i.style.cssText='display:block;width:auto;height:auto;max-width:min(92vw,560px);max-height:84vh;border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,.5)';
    var c=document.createElement('button'); c.type='button'; c.setAttribute('aria-label','Close the Christmas card'); c.textContent='\u00d7';
    c.style.cssText='position:absolute;top:-14px;right:-6px;width:46px;height:46px;padding:0;border:2px solid #fff;border-radius:50%;background:#14100c;color:#fff;font:400 28px/1 Arial,sans-serif;cursor:pointer';
    function close(){ try{localStorage.setItem(KEY,'1');}catch(e){} document.removeEventListener('keydown',key); w.remove(); if(last&&last.focus) last.focus(); }
    function key(e){ if(e.key==='Escape') close(); if(e.key==='Tab'){ e.preventDefault(); c.focus(); } }
    c.onclick=close; w.onclick=function(e){ if(e.target===w) close(); };
    i.onload=function(){ box.appendChild(i); box.appendChild(c); w.appendChild(box); document.body.appendChild(w); document.addEventListener('keydown',key); requestAnimationFrame(function(){ w.style.opacity='1'; }); c.focus({preventScroll:true}); };
  }
  if (document.readyState==='complete') setTimeout(show,900); else addEventListener('load',function(){ setTimeout(show,900); });
})();
