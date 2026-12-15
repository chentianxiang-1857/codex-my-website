(() => {
 const $=s=>document.querySelector(s);
 const quiet=matchMedia('(prefers-reduced-motion: reduce)');
 const fine=matchMedia('(hover:hover) and (pointer:fine)');
 const ease='cubic-bezier(.22,.78,.22,1)';
 const mast=$('.mast'),film=$('.type-film'),cover=$('.cover');
 const lens=document.createElement('div'),canvas=document.createElement('canvas');
 canvas.width=canvas.height=420;
 const ctx=canvas.getContext('2d');
 lens.className='loupe';lens.setAttribute('aria-hidden','true');
 lens.append(canvas);mast.append(lens);
 let x=0,y=0,tx=0,ty=0,live=false,raf=0;
 function frame(){
  if(!live)return;
  x+=(tx-x)*.29;y+=(ty-y)*.29;
  const d=lens.offsetWidth;
  lens.style.transform='translate3d('+(x-d/2)+'px,'+(y-d/2)+'px,0)';
  if(film.readyState>=2&&film.videoWidth){
   const ratio=Math.min(film.clientWidth/film.videoWidth,film.clientHeight/film.videoHeight);
   const sx=(x-film.clientWidth/2)/ratio+film.videoWidth/2;
   const sy=(y-film.clientHeight/2)/ratio+film.videoHeight/2;
   const w=d/(ratio*1.58);
   ctx.fillStyle='white';ctx.fillRect(0,0,420,420);
   ctx.drawImage(film,sx-w/2,sy-w/2,w,w,0,0,420,420);
  }
  raf=requestAnimationFrame(frame)
 }
 function stop(){
  live=false;cancelAnimationFrame(raf);mast.classList.remove('inspecting')
 }
 mast.addEventListener('pointermove',e=>{
  if(!fine.matches||quiet.matches||e.pointerType==='touch'||film.hidden)return;
  const r=film.getBoundingClientRect();
  tx=e.clientX-r.left;ty=e.clientY-r.top;
  if(!live){live=true;x=tx;y=ty;mast.classList.add('inspecting');frame()}
 });
 for(const event of ['pointerleave','pointercancel'])mast.addEventListener(event,stop);
 window.addEventListener('blur',stop);
 window.addEventListener('scroll',stop,{passive:true});
 document.addEventListener('visibilitychange',stop);quiet.addEventListener('change',stop);
 film.addEventListener('click',()=>{
  if(quiet.matches)return;
  const msg=document.createElement('span');
  msg.className='imprint';msg.textContent=film.paused?'Ⅱ　定格':'▶　播放';
  mast.append(msg);
  msg.animate([{opacity:0,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)',offset:.17},{opacity:1,offset:.7},{opacity:0}],{duration:860}).onfinish=()=>msg.remove()
 });
 const slides=Array.from(cover.querySelectorAll('.cover-shot'));
 let prev=0;
 const edge=document.createElement('i');edge.className='edge';cover.append(edge);
 const pointer=document.createElement('span');pointer.className='leaf-point';pointer.setAttribute('aria-hidden','true');cover.append(pointer);
 cover.tabIndex=0;cover.setAttribute('role','button');cover.setAttribute('aria-label','翻阅封面，按左右方向键切换图片');
 const turn=d=>$('[data-turn="'+d+'"]').click();
 let swipe=null,skip=false;
 cover.addEventListener('touchstart',e=>{swipe=e.touches[0].clientX;skip=false},{passive:true});
 cover.addEventListener('touchend',e=>{skip=Math.abs(swipe-e.changedTouches[0].clientX)>25},{passive:true});
 cover.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight','Enter',' '].includes(e.key)){e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)}
 };
 cover.addEventListener('pointermove',e=>{
  if(!fine.matches||quiet.matches||e.pointerType==='touch')return;
  const r=cover.getBoundingClientRect();
  const left=e.clientX-r.left,top=e.clientY-r.top;
  pointer.textContent=left<r.width/2?'←':'→';
  pointer.style.transform='translate3d('+(left-29)+'px,'+(top-29)+'px,0)';
  cover.classList.add('pointing')
 });
 cover.onpointerleave=()=>cover.classList.remove('pointing');
 cover.onclick=e=>{
  if(skip){skip=false;return}
  const r=cover.getBoundingClientRect();turn(e.clientX<r.left+r.width/2?-1:1)
 };
 document.querySelectorAll('[data-turn]').forEach(button=>button.addEventListener('click',()=>{
  const current=slides.findIndex(s=>s.classList.contains('show')),dir=Number(button.dataset.turn);
  if(!quiet.matches){
   const incoming=slides[current],outgoing=slides[prev];
   for(const s of [...slides,edge])s.getAnimations().forEach(a=>a.cancel());
   slides.forEach(s=>s.style.zIndex=0);
   outgoing.style.zIndex=1;incoming.style.zIndex=2;
   const opts={duration:720,easing:ease};
   outgoing.animate([{opacity:1,transform:'translateX(0)'},{opacity:1,transform:'translateX('+(-dir*5)+'%)'}],opts);
   incoming.animate([{clipPath:dir===1?'inset(0 0 0 100%)':'inset(0 100% 0 0)',transform:'translateX('+(dir*5)+'%)'},{clipPath:'inset(0)',transform:'translateX(0)'}],opts);
   edge.animate([{left:dir===1?'100%':'0%',opacity:0},{opacity:.8,offset:.16},{opacity:.5,offset:.75},{left:dir===1?'0%':'100%',opacity:0}],opts);
   $('#figtext').animate([{opacity:.15,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:430,easing:ease})
  }
  prev=current
 }));
 document.addEventListener('click',e=>{
  const summary=e.target.closest('summary');
  if(!summary||e.defaultPrevented||quiet.matches)return;
  const panel=summary.parentElement;
  e.preventDefault();
  if(panel.dataset.busy)return;
  panel.dataset.busy='1';
  const go=!panel.open,from=panel.offsetHeight;
  panel.open=true;const to=go?panel.offsetHeight:summary.offsetHeight;
  panel.style.overflow='hidden';
  const anim=panel.animate([{height:from+'px'},{height:to+'px'}],{duration:345,easing:ease});
  anim.onfinish=()=>{panel.open=go;panel.style.overflow='';delete panel.dataset.busy}
 });
})();

// Keep the reading and magnification cues within the photo, including at the edges.
(() => {
 const follow=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
 const crops='.plate,.feature .lhs a,.feature .duo a';
 document.addEventListener('pointermove',event=>{
   if(!follow.matches||event.pointerType!=='mouse')return;
   const frame=event.target.closest(crops);
   if(!frame)return;
   const rect=frame.getBoundingClientRect();
   const inside=(x,w)=>Math.min(w-29,Math.max(29,x))+'px';
   frame.style.setProperty('--cx',inside(event.clientX-rect.left,rect.width));
   frame.style.setProperty('--cy',inside(event.clientY-rect.top,rect.height));
   frame.classList.add('tracking')
 },{passive:true});
 document.addEventListener('pointerout',event=>{
   const frame=event.target.closest(crops);
   if(frame&&!frame.contains(event.relatedTarget))frame.classList.remove('tracking')
 });
})();
