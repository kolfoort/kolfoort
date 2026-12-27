const toggle=document.querySelector('.menu'),nav=document.querySelector('nav');function closeMenu(){toggle.setAttribute('aria-expanded','false');toggle.textContent='Menu';nav.classList.remove('open')}toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close':'Menu';nav.classList.toggle('open',open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();toggle.focus()}});document.querySelector('#year').textContent=new Date().getFullYear();

// Decorative motion respects reduced-motion/data-saving and pauses offscreen.
(()=>{
const video=document.querySelector('.hero-video');if(!video)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let inView=false,failed=false;
async function sync(){
 if(reduced.matches||navigator.connection?.saveData||!inView||document.hidden||failed){video.pause();return;}
 const source=video.querySelector('source');if(!source.src){source.src=source.dataset.src;video.load();}
 try{await video.play();}catch{video.classList.remove('is-ready');}
}
video.addEventListener('playing',()=>video.classList.add('is-ready'));
video.addEventListener('error',()=>{failed=true;video.classList.remove('is-ready');});
new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;sync();},{threshold:.1}).observe(video);
reduced.addEventListener('change',()=>{if(reduced.matches)video.classList.remove('is-ready');sync();});
document.addEventListener('visibilitychange',sync);
})();

(()=>{
const v=document.querySelector('.hero-video'),title=document.querySelector('.hero-sector'),detail=document.querySelector('.hero-sector-detail');
if(!v||!title||!detail)return;
function sector(){const t=v.currentTime;title.textContent=t>=44.375?'SECURE CONNECTIVITY':t>=40?'ENERGY':t>=30?'METALS':t>=15?'PRECIOUS METALS':t>=10?'SUGAR':'AGRICULTURE';detail.textContent=t>=44.375?'QVN':t>=40?'Handled by Nexora International':'';}
v.addEventListener('timeupdate',sector);v.addEventListener('loadedmetadata',sector);
})();
