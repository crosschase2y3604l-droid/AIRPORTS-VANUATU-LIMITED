document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('yr').textContent=new Date().getFullYear();
    const nb=document.getElementById('navbar');
    window.addEventListener('scroll',()=>{nb.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
    const mb=document.getElementById('menu-btn'),mo=document.getElementById('mobile-overlay');
    if(mb&&mo){mb.addEventListener('click',()=>{mb.classList.toggle('active');mo.classList.toggle('active');document.body.style.overflow=mo.classList.contains('active')?'hidden':''});mo.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mb.classList.remove('active');mo.classList.remove('active');document.body.style.overflow=''}))}
    const io=new IntersectionObserver(e=>{e.forEach(el=>{if(el.isIntersecting)el.target.classList.add('visible')})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.anim-scroll').forEach(el=>io.observe(el));
    document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const id=this.getAttribute('href');if(id==='#')return;const t=document.querySelector(id);if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-nb.offsetHeight-10,behavior:'smooth'})})});
    const f=document.getElementById('avl-form');
    if(f){f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.submit-btn'),o=b.textContent;b.textContent='Sending...';b.disabled=true;b.style.opacity='.7';setTimeout(()=>{b.textContent='✓ Message Sent';b.style.background='#22c55e';setTimeout(()=>{f.reset();b.textContent=o;b.disabled=false;b.style.opacity='';b.style.background=''},3000)},1500)})}
    // Floating orbs background
    const cv=document.getElementById('orbs-bg');if(cv){const ctx=cv.getContext('2d');let w,h;function rs(){w=cv.width=innerWidth;h=cv.height=innerHeight}rs();addEventListener('resize',rs);
    const colors=['rgba(168,85,247,','rgba(6,182,212,','rgba(236,72,153,','rgba(34,197,94,'];
    const orbs=[];for(let i=0;i<35;i++)orbs.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6,r:Math.random()*4+2,c:colors[Math.floor(Math.random()*colors.length)],o:Math.random()*.3+.05});
    function dr(){ctx.clearRect(0,0,w,h);orbs.forEach(o=>{o.x+=o.vx;o.y+=o.vy;if(o.x<0||o.x>w)o.vx*=-1;if(o.y<0||o.y>h)o.vy*=-1;
    ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,Math.PI*2);ctx.fillStyle=o.c+o.o+')';ctx.fill();
    ctx.beginPath();ctx.arc(o.x,o.y,o.r*3,0,Math.PI*2);ctx.fillStyle=o.c+(o.o*.3)+')';ctx.fill()});
    requestAnimationFrame(dr)}dr()}
});
