const header=document.querySelector('.header'),nav=document.querySelector('.nav'),burger=document.querySelector('.burger');
const onScroll=()=>header.classList.toggle('is-scrolled',scrollY>40);
addEventListener('scroll',onScroll,{passive:true});onScroll();
burger.addEventListener('click',()=>{const o=nav.classList.toggle('is-open');burger.setAttribute('aria-expanded',o)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('is-open')));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
