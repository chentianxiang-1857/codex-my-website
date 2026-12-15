const sources={
  "13": "images/optimized/20251223red-honesty-2-0-111-b15c46c352.jpg",
  "14": "images/optimized/20251223red-honesty-2-0-121-a1b2efdf58.jpg",
  "20": "images/optimized/2020-004-15e6b00720.jpg",
  "28": "images/optimized/smarttouch-fit-1-011-dbde391d8f.jpg",
  "29": "images/optimized/smarttouch-fit-1-012-40ac3c5e34.jpg",
  "46": "images/dangshan-pic/砀山品牌20251223Red Honesty 2.0 _副本_页面_118.jpg"
};
let sound=true;
(() => {
 const get=s=>document.querySelector(s);
 const mast=get('.mast');
 mast.setAttribute('data-press','');
 mast.setAttribute('role','img');
 const cover=get('.cover');
 const shots=[...cover.querySelectorAll('.cover-shot')];
 const turn=document.querySelectorAll('[data-turn]');
 const credit=get('#figtext'),link=get('.deckbottom .link');
 const number=n=>String(n).padStart(2,'0');
 let current=0;
 function display(index){
   current=index;
   const {project,title,link:label,caption,en,case:key}=shots[index].dataset;
   shots.forEach((shot,i)=>{
     shot.classList.toggle('show',i===index);
     shot.setAttribute('aria-hidden',i!==index);
   });
   get('.serial span').firstChild.textContent=title;
   get('.serial em').textContent=project;
   get('.deckbottom em').textContent=project;
   link.href='#'+key;
   link.firstChild.textContent=label+' ';
   credit.innerHTML='<b>'+number(index+1)+'</b>　/　'+number(shots.length)+' <span>'+caption+'</span><i>'+en+'</i>';
 }
 display(0);
 turn.forEach(b=>b.onclick=()=>display((current+Number(b.dataset.turn)+shots.length)%shots.length));
 let start;
 cover.addEventListener('touchstart',e=>{start=e.touches[0]}, {passive:true});
 cover.addEventListener('touchend',e=>{
  if(!start)return;
  const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;
  if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.5)turn[dx<0?1:0].click();
  start=null;
 },{passive:true});
})();

(() => {
 const dialog=document.querySelector('main dialog'),video=dialog.querySelector('video');
 const toggle=dialog.querySelector('.play'),audio=dialog.querySelector('.audio');
 const mobile=matchMedia('(max-width:760px), (max-aspect-ratio: 1/1)');
 let paused=false;
 function sync(){
   toggle.textContent=video.paused?'播放':'暂停';
   audio.textContent=video.muted?'开启声音':'关闭声音'
 }
 async function play(){
   if(paused||!dialog.open||document.hidden){video.pause();sync();return}
   const prefix='images/hero/'+(mobile.matches?'m-':'');
   if(video.getAttribute('src')!==prefix+'flow.mp4'){
     video.poster=prefix+'cover.webp';video.src=prefix+'flow.mp4'
   }
   video.muted=!sound;
   try{await video.play()}catch(error){
     if(error.name==='NotAllowedError'&&dialog.open){
       window.pressPlayback.set(false);video.play().catch(sync)
     }
   }
   sync()
 }
 audio.onclick=()=>{sound=video.muted;video.muted=!sound;if(sound){paused=false;play()}sync()};
 toggle.onclick=()=>{paused=!video.paused;play()};
 video.onpause=video.onplaying=video.onvolumechange=sync;
 document.querySelector('.watch').onclick=()=>{dialog.showModal();paused=false;play()};
 dialog.querySelector('.close').onclick=()=>dialog.close();dialog.onclose=play;
 document.addEventListener('visibilitychange',play);mobile.onchange=play;
})();
