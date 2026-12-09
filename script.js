const root=document.documentElement,themeButton=document.getElementById('themeToggle');
const savedTheme=localStorage.getItem('sn_editorial_theme');if(savedTheme)root.dataset.theme=savedTheme;
themeButton?.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=next;localStorage.setItem('sn_editorial_theme',next);});
const progress=document.getElementById('progress'),updateProgress=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?window.scrollY/max*100:0)+'%';};
window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();
const menuButton=document.getElementById('menuToggle'),nav=document.querySelector('.main-nav');
menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));
const targets=document.querySelectorAll('.project-card,.section-heading,.intro-grid,.principles>div,.experience-list article,.toolkit-list>div,.film-card,.about-detail,.about-lead');
targets.forEach(el=>el.classList.add('reveal-up'));
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});targets.forEach(el=>observer.observe(el));}else{targets.forEach(el=>el.classList.add('is-visible'));}
const dialog=document.getElementById('videoDialog'),video=document.getElementById('projectVideo'),videoTitle=document.getElementById('videoTitle');
document.querySelectorAll('.film-card').forEach(card=>card.addEventListener('click',()=>{videoTitle.textContent=card.dataset.title+' — walkthrough';video.src=card.dataset.video;dialog.showModal();video.play().catch(()=>{});}));
const closeVideo=()=>{video.pause();video.removeAttribute('src');video.load();dialog.close();};
document.getElementById('closeVideo')?.addEventListener('click',closeVideo);dialog?.addEventListener('click',event=>{if(event.target===dialog)closeVideo();});
dialog?.addEventListener('close',()=>{video.pause();video.removeAttribute('src');video.load();});
