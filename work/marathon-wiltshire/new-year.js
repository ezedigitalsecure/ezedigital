/* Happy New Year fireworks: shows once per visitor, until midnight on Sunday 3 January 2027 */
(function(){
  if (Date.now() >= Date.parse('2027-01-04T00:00:00Z')) return;
  var s=document.currentScript, d=s?s.dataset:{}, KEY='new-year-2027';
  try { if (localStorage.getItem(KEY)) return; } catch(e){}
  var cols=(d.colors||'#FFD54A,#FFFFFF').split(','), still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function show(){
    var last=document.activeElement, w=document.createElement('div'), cv=document.createElement('canvas'), g=cv.getContext('2d');
    w.setAttribute('role','dialog'); w.setAttribute('aria-modal','true'); w.setAttribute('aria-label','Happy New Year');
    w.style.cssText='position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;opacity:0;transition:opacity .6s;cursor:pointer;background:'+(d.sky||'rgba(6,8,20,.92)');
    cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none'; cv.setAttribute('aria-hidden','true');
    var t=document.createElement('div'); t.style.cssText='position:relative;max-width:900px;color:#fff;font-family:'+(d.font||'inherit')+';text-shadow:0 2px 24px rgba(0,0,0,.75)';
    function line(x,css){ var p=document.createElement('div'); p.textContent=x; p.style.cssText=css; t.appendChild(p); }
    line('Happy New Year','font-size:clamp(44px,9vw,112px);line-height:1.05;margin:0;font-weight:'+(d.weight||400)+';color:'+cols[0]);
    line(d.line||'Here’s to a brilliant 2027.','font-size:clamp(19px,2.6vw,32px);line-height:1.4;margin:18px 0 0');
    line(d.from||'','font-size:clamp(16px,1.8vw,22px);line-height:1.4;margin:10px 0 0;opacity:.85');
    var c=document.createElement('button'); c.type='button'; c.setAttribute('aria-label','Close'); c.textContent='\u00d7';
    c.style.cssText='position:absolute;top:18px;right:18px;width:48px;height:48px;padding:0;border:2px solid #fff;border-radius:50%;background:rgba(0,0,0,.45);color:#fff;font:400 28px/1 Arial,sans-serif;cursor:pointer';
    w.appendChild(cv); w.appendChild(t); w.appendChild(c); document.body.appendChild(w);
    var W,H,r=Math.min(devicePixelRatio||1,2), up=[], bits=[], next=0, on=true, t0=0, prev=0, timer;
    function size(){ W=innerWidth; H=innerHeight; cv.width=W*r; cv.height=H*r; g.setTransform(r,0,0,r,0,0); }
    size(); addEventListener('resize',size);
    function pick(){ return cols[Math.floor(Math.random()*cols.length)]; }
    function burst(x,y,col){ var n=W<600?54:84, v=(W<600?150:230)*(.75+Math.random()*.5), two=pick();
      for(var i=0;i<n;i++){ var a=i/n*6.283+Math.random()*.08, k=v*(.35+Math.random()*.65); bits.push({x:x,y:y,vx:Math.cos(a)*k,vy:Math.sin(a)*k,life:1,fade:.42+Math.random()*.3,c:i%3?col:two,s:1.4+Math.random()*1.6}); } }
    function frame(now){
      if(!on) return; if(!t0){ t0=prev=now; } var dt=Math.min((now-prev)/1000,.05), e=now-t0; prev=now;
      g.globalCompositeOperation='destination-out'; g.fillStyle='rgba(0,0,0,'+Math.min(1,dt*6)+')'; g.fillRect(0,0,W,H); g.globalCompositeOperation='lighter';
      if(e>next && e<9000){ var x=W*(.1+Math.random()*.8); up.push({x:x,y:H+6,vy:-H*(.85+Math.random()*.25),to:H*(.12+Math.random()*.38),c:pick()}); next=e+480+Math.random()*260; }
      up=up.filter(function(u){ u.y+=u.vy*dt; g.globalAlpha=.9; g.fillStyle=u.c; g.beginPath(); g.arc(u.x,u.y,2.2,0,6.283); g.fill(); if(u.y<=u.to){ burst(u.x,u.y,u.c); return false; } return true; });
      bits=bits.filter(function(b){ b.life-=b.fade*dt; if(b.life<=0) return false; b.vx*=1-1.1*dt; b.vy=b.vy*(1-1.1*dt)+85*dt; b.x+=b.vx*dt; b.y+=b.vy*dt; g.globalAlpha=Math.max(0,b.life); g.fillStyle=b.c; g.beginPath(); g.arc(b.x,b.y,b.s,0,6.283); g.fill(); return true; });
      g.globalAlpha=1; requestAnimationFrame(frame);
    }
    function close(){ if(!on) return; on=false; clearTimeout(timer); removeEventListener('resize',size); document.removeEventListener('keydown',key); w.style.opacity='0'; w.style.pointerEvents='none'; setTimeout(function(){ w.remove(); },650); if(last&&last.focus) last.focus({preventScroll:true}); }
    function key(e){ if(e.key==='Escape') close(); if(e.key==='Tab'){ e.preventDefault(); c.focus(); } }
    w.onclick=close; document.addEventListener('keydown',key);
    try{ localStorage.setItem(KEY,'1'); }catch(e){}
    requestAnimationFrame(function(){ w.style.opacity='1'; }); c.focus({preventScroll:true});
    if(still){ for(var i=0;i<5;i++) burst(W*(.12+.19*i),H*(.18+.1*(i%2)),cols[i%cols.length]); bits.forEach(function(b){ g.globalAlpha=.9; g.fillStyle=b.c; g.beginPath(); g.arc(b.x+b.vx*.45,b.y+b.vy*.45,b.s,0,6.283); g.fill(); }); }
    else { requestAnimationFrame(frame); timer=setTimeout(close,11500); }
  }
  if (document.readyState==='complete') setTimeout(show,700); else addEventListener('load',function(){ setTimeout(show,700); });
})();
