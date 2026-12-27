document.documentElement.classList.add('js');

const phone='919761951380';
const wa=(msg='Hello Khanna Digital Studio, I would like to enquire about a photography booking.')=>'https://wa.me/'+phone+'?text='+encodeURIComponent(msg);
document.querySelectorAll('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa||undefined));
const header=document.querySelector('.site-header');
const onScroll=()=>{if(header)header.classList.toggle('scrolled',window.scrollY>30)};
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
const toggle=document.querySelector('.menu-toggle'),menu=document.querySelector('.mobile-menu');
if(toggle&&menu){toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',open?'true':'false');toggle.textContent=open?'×':'☰'});menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');toggle.textContent='☰';toggle.setAttribute('aria-expanded','false')}))}
const page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
document.querySelectorAll('[data-page]').forEach(a=>{if(a.dataset.page===page)a.classList.add('active')});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const filters=document.querySelectorAll('.filter-btn'),items=[...document.querySelectorAll('.portfolio-item')];
filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>b.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;items.forEach(item=>item.classList.toggle('hidden',f!=='all'&&item.dataset.category!==f))}));
const lb=document.querySelector('.lightbox');
if(lb){const img=lb.querySelector('img');let list=[],cur=0,opener=null;
const show=n=>{cur=(n+list.length)%list.length;const p=list[cur].querySelector('img');img.src=p.src;img.alt=p.alt};
const open=item=>{opener=item;list=items.filter(i=>!i.classList.contains('hidden'));show(list.indexOf(item));lb.classList.add('open');lb.setAttribute('aria-hidden','false');lb.querySelector('.close').focus()};
const close=()=>{lb.classList.remove('open');lb.setAttribute('aria-hidden','true');opener?.focus()};
items.forEach(i=>{i.tabIndex=0;i.setAttribute('role','button');i.addEventListener('click',()=>open(i));i.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(i)}})});
lb.querySelector('.close').addEventListener('click',close);lb.querySelector('.prev').addEventListener('click',()=>show(cur-1));lb.querySelector('.next').addEventListener('click',()=>show(cur+1));
lb.addEventListener('click',e=>{if(e.target===lb)close()});
document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)})}
const form=document.querySelector('#booking-form');if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const msg=`Hello Khanna Digital Studio! I'd like to enquire about a booking.\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nShoot Type: ${d.get('shoot')}\nEvent Date: ${d.get('date')||'Not decided'}\nMessage: ${d.get('message')||'Please share details.'}`;const url=wa(msg);if(!window.open(url,'_blank'))location.href=url})}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const target=document.querySelector(a.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth'})}}));


// Hero slideshow: autoplay, arrows, dots, swipe and pause on hover/focus.
(()=>{const hero=document.querySelector('.hero-slider');if(!hero)return;const slides=[...hero.querySelectorAll('.hero-slide')],dots=[...hero.querySelectorAll('.slider-dots button')];let index=0,timer=null;const show=n=>{index=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle('active',i===index));dots.forEach((d,i)=>d.classList.toggle('active',i===index))};const stop=()=>{if(timer)clearInterval(timer);timer=null};const start=()=>{stop();if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>show(index+1),5200)};hero.querySelector('.slider-prev')?.addEventListener('click',()=>{show(index-1);start()});hero.querySelector('.slider-next')?.addEventListener('click',()=>{show(index+1);start()});dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);start()}));hero.addEventListener('mouseenter',stop);hero.addEventListener('mouseleave',start);hero.addEventListener('focusin',stop);hero.addEventListener('focusout',start);let touchX=0;hero.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].screenX},{passive:true});hero.addEventListener('touchend',e=>{const dx=e.changedTouches[0].screenX-touchX;if(Math.abs(dx)>45){show(index+(dx<0?1:-1));start()}},{passive:true});show(0);start()})();

// no past event dates
const dt=document.querySelector('#date');if(dt){const n=new Date();dt.min=new Date(n-n.getTimezoneOffset()*6e4).toISOString().slice(0,10)}
// floating WhatsApp button (desktop)
const f=document.createElement('a');f.className='wa-float';f.href=wa();f.target='_blank';f.rel='noopener';f.textContent='WhatsApp us';document.body.appendChild(f);

// 3D tilt: follows mouse; on touch screens the card in the middle of the screen pops up
const tilt=document.querySelectorAll('.service-card,.why-card,.package,.step');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 if(matchMedia('(hover:hover)').matches){tilt.forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*10+'deg');c.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*10+'deg')});c.addEventListener('mouseleave',()=>{c.style.removeProperty('--rx');c.style.removeProperty('--ry')})})}
 else if('IntersectionObserver' in window){const o=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in3d',e.isIntersecting)),{rootMargin:'-42% 0px -42% 0px'});tilt.forEach(c=>o.observe(c))}
}

// no blank boxes: replace any photo that fails to load
document.querySelectorAll('img').forEach(im=>{const fail=()=>{im.onerror=null;im.src='assets/fallback.svg'};if(!im.getAttribute('src'))return;im.onerror=fail;if(im.complete&&!im.naturalWidth)fail()});
