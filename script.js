const root=document.documentElement,themeBtn=document.getElementById('themeBtn'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
themeBtn?.addEventListener('click',()=>{const apply=()=>{const next=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=next;localStorage.setItem('sn_theme',next)};if(!reduce&&document.startViewTransition)document.startViewTransition(apply);else apply()});
const progress=document.getElementById('progress'),update=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%'};addEventListener('scroll',update,{passive:true});update();
const menu=document.getElementById('menuToggle'),links=document.querySelector('.links');menu?.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')});links?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in','lit');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal,.timeline li').forEach(el=>io.observe(el));
const navLinks=[...document.querySelectorAll('.links a')],spy=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)navLinks.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}),{rootMargin:'-42% 0px -50% 0px'});document.querySelectorAll('main section[id]').forEach(s=>spy.observe(s));
document.querySelectorAll('.filters button').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filters button').forEach(b=>b.classList.toggle('active',b===btn));const f=btn.dataset.filter;document.querySelectorAll('.project-grid .card').forEach(card=>card.classList.toggle('is-hidden',f!=='all'&&!card.dataset.category.split(' ').includes(f)))}));
if(fine&&!reduce){document.querySelectorAll('.card').forEach(card=>card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.setProperty('--mx',e.clientX-r.left+'px');card.style.setProperty('--my',e.clientY-r.top+'px')}))}

document.getElementById('year').textContent=new Date().getFullYear();
document.querySelectorAll('.video-item video').forEach(active=>active.addEventListener('play',()=>document.querySelectorAll('.video-item video').forEach(other=>{if(other!==active)other.pause()})));
const videoVisibility=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){if(e.target.hasAttribute('data-autoplay')&&!reduce)e.target.play().catch(()=>{})}else{e.target.pause()}}),{threshold:.35});document.querySelectorAll('.video-item video').forEach(v=>videoVisibility.observe(v));

const videoTrack=document.getElementById('videoTrack'),videoSlides=[...document.querySelectorAll('.video-item')],videoDots=[...document.querySelectorAll('#videoDots button')],videoCurrent=document.getElementById('videoCurrent'),videoPrev=document.getElementById('videoPrev'),videoNext=document.getElementById('videoNext');let activeVideoSlide=0;
function showVideoSlide(index){activeVideoSlide=Math.max(0,Math.min(index,videoSlides.length-1));videoSlides.forEach((slide,i)=>{if(i!==activeVideoSlide)slide.querySelector('video')?.pause()});videoTrack.scrollTo({left:videoSlides[activeVideoSlide].offsetLeft-videoTrack.offsetLeft,behavior:reduce?'auto':'smooth'});videoDots.forEach((dot,i)=>dot.classList.toggle('active',i===activeVideoSlide));videoCurrent.textContent=String(activeVideoSlide+1).padStart(2,'0');videoPrev.disabled=activeVideoSlide===0;videoNext.disabled=activeVideoSlide===videoSlides.length-1}
videoPrev?.addEventListener('click',()=>showVideoSlide(activeVideoSlide-1));videoNext?.addEventListener('click',()=>showVideoSlide(activeVideoSlide+1));videoDots.forEach((dot,i)=>dot.addEventListener('click',()=>showVideoSlide(i)));
let videoScrollTimer;videoTrack?.addEventListener('scroll',()=>{clearTimeout(videoScrollTimer);videoScrollTimer=setTimeout(()=>{const width=videoSlides[0]?.getBoundingClientRect().width||1;showVideoSlide(Math.round(videoTrack.scrollLeft/width))},100)},{passive:true});showVideoSlide(0);


// Premium motion details: stagger the existing reveal system without adding scroll work.
if(!reduce){
  document.querySelectorAll('.project-grid .card,.skills>div,.principles>div,.stats>div').forEach((el,i)=>{
    el.style.transitionDelay=(Math.min(i%4,3)*55)+'ms';
  });
}
// Pointer spotlight coordinates are already tracked for cards; keep the effect disabled
// on coarse pointers and let CSS provide a quiet neutral fallback.
if(fine&&!reduce){
  document.querySelectorAll('.card').forEach(card=>{
    card.addEventListener('pointerleave',()=>{card.style.setProperty('--mx','50%');card.style.setProperty('--my','50%')});
  });
}



// Scroll-linked progress rail for the Experience timeline.
// The fill follows the reader's position and reverses naturally when scrolling upward.
const experienceTimeline=document.querySelector('#experience .timeline');
if(experienceTimeline){
  const experienceItems=[...experienceTimeline.querySelectorAll('li')];
  let timelineFrame=0;
  const updateExperienceProgress=()=>{
    timelineFrame=0;
    const rect=experienceTimeline.getBoundingClientRect();
    const anchor=window.innerHeight*.46;
    const progress=Math.max(0,Math.min(1,(anchor-rect.top)/Math.max(1,rect.height)));
    experienceTimeline.style.setProperty('--timeline-progress',(progress*100)+'%');
    experienceItems.forEach(item=>{
      const markerPosition=item.offsetTop+30;
      item.classList.toggle('is-passed',progress*rect.height>=markerPosition+2);
      item.classList.toggle('is-current',progress*rect.height>=markerPosition-3&&progress*rect.height<=markerPosition+3);
    });
  };
  const requestExperienceProgress=()=>{
    if(!timelineFrame)timelineFrame=requestAnimationFrame(updateExperienceProgress);
  };
  addEventListener('scroll',requestExperienceProgress,{passive:true});
  addEventListener('resize',requestExperienceProgress,{passive:true});
  requestExperienceProgress();
}
