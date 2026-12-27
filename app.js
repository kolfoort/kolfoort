const toggle=document.querySelector('.menu'),nav=document.querySelector('nav');function closeMenu(){toggle.setAttribute('aria-expanded','false');toggle.textContent='Menu';nav.classList.remove('open')}toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close':'Menu';nav.classList.toggle('open',open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();toggle.focus()}});document.querySelector('#year').textContent=new Date().getFullYear();

// Decorative motion loads only when appropriate and pauses outside the viewport.
(()=>{
const video=document.querySelector('.hero-video'),control=document.querySelector('.motion-control');
if(!video||!control)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let inView=false,userPaused=false,failed=false;
const allowed=()=>!reduced.matches&&!navigator.connection?.saveData;
async function sync(){
 if(!allowed()||!inView||document.hidden||userPaused||failed){video.pause();return;}
 const source=video.querySelector('source');
 if(!source.src){source.src=source.dataset.src;video.load();}
 try{await video.play();}catch{control.hidden=false;control.textContent='Play';control.setAttribute('aria-label','Play animation');}
}
video.addEventListener('playing',()=>{video.classList.add('is-ready');control.hidden=false;control.textContent='Pause';control.setAttribute('aria-label','Pause animation');});
video.addEventListener('pause',()=>{control.textContent='Play';control.setAttribute('aria-label','Play animation');});
video.addEventListener('error',()=>{failed=true;video.classList.remove('is-ready');control.hidden=true;});
control.addEventListener('click',()=>{userPaused=!video.paused;if(userPaused)video.pause();else sync();});
new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;sync();},{threshold:.1}).observe(video);
reduced.addEventListener('change',()=>{control.hidden=!allowed();sync();});
document.addEventListener('visibilitychange',sync);
})();

(()=>{
const v=document.querySelector('.hero-video'),title=document.querySelector('.hero-sector'),detail=document.querySelector('.hero-sector-detail');
if(!v||!title||!detail)return;
function sector(){const t=v.currentTime;title.textContent=t>=44.6?'SECURE CONNECTIVITY':t>=40?'ENERGY':t>=30?'METALS':t>=15?'PRECIOUS METALS':t>=10?'SUGAR':'AGRICULTURE';detail.textContent=t>=44.6?'QVN':t>=40?'Handled by Nexora International':'';}
v.addEventListener('timeupdate',sector);v.addEventListener('loadedmetadata',sector);
})();
