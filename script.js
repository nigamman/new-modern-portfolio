const root=document.documentElement;
const themeButton=document.getElementById('themeToggle');
const savedTheme=localStorage.getItem('sn_editorial_theme');
if(savedTheme) root.dataset.theme=savedTheme;
themeButton?.addEventListener('click',()=>{
  const next=root.dataset.theme==='dark'?'light':'dark';
  root.dataset.theme=next;
  localStorage.setItem('sn_editorial_theme',next);
});
const progress=document.getElementById('progress');
const updateProgress=()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=(max>0?window.scrollY/max*100:0)+'%';
};
window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();

const menuButton=document.getElementById('menuToggle');
const nav=document.querySelector('.main-nav');
menuButton?.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');
});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');
}));

const dialog=document.getElementById('videoDialog');
const video=document.getElementById('projectVideo');
const videoTitle=document.getElementById('videoTitle');
document.querySelectorAll('.film-card').forEach(card=>card.addEventListener('click',()=>{
  const source=card.dataset.video;
  videoTitle.textContent=card.dataset.title+' — walkthrough';
  video.src=source;
  dialog.showModal();
  video.play().catch(()=>{});
}));
const closeVideo=()=>{
  video.pause();video.removeAttribute('src');video.load();dialog.close();
};
document.getElementById('closeVideo')?.addEventListener('click',closeVideo);
dialog?.addEventListener('click',event=>{if(event.target===dialog)closeVideo();});
dialog?.addEventListener('close',()=>{video.pause();video.removeAttribute('src');video.load();});
