const progress=document.querySelector('.scroll-progress span');
const glow=document.querySelector('.cursor-glow');
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%'}
addEventListener('scroll',updateScroll,{passive:true});updateScroll();
addEventListener('pointermove',e=>{if(glow&&innerWidth>=700){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'}});
menuButton?.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(opened))});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false')}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=Math.min(i%4*70,210)+'ms';observer.observe(el)});