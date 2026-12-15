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
 get('.edline').innerHTML='<span>设计特刊　<i>Vol. 01</i></span><span class="edition-title">STUDIO JOURNAL</span><span>区域公用品牌　 /　 砀山</span>';
 get('.serial').innerHTML='<span>砀山　 /　 品牌与包装<br><em>Red Honesty 2.0</em></span>';
 get('.deckbottom p').hidden=true;
 get('.deckbottom .link').innerHTML='阅读砀山专题 <span aria-hidden="true">↓</span>';
 get('.cover').setAttribute('role','group');
 get('.cover').setAttribute('aria-label','砀山封面作品');
 const figures = ['鲜果礼盒','新年礼赠','城市展厅'];
 const english = ['Packaging','Campaign','Spatial Design'];
 const credit=get('#figtext');
 function label(){
   const index=[...document.querySelectorAll('.cover img')].findIndex(x=>x.classList.contains('show'));
   if(index<0)return;
   credit.innerHTML='<b>0'+(index+1)+'</b>　/　03 <span>'+figures[index]+'</span><i>'+english[index]+'</i>';
   document.querySelectorAll('.cover img').forEach((x,i)=>x.setAttribute('aria-hidden',i!==index));
 }
 label();
 const turn=document.querySelectorAll('[data-turn]');

 const cover=get('.cover');
 let start;
 cover.addEventListener('touchstart',e=>{start=e.touches[0]}, {passive:true});
 cover.addEventListener('touchend',e=>{
  if(!start)return;
  const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;
  if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.5)turn[dx<0?1:0].click();
  start=null;
 },{passive:true});
 document.querySelectorAll('[data-turn]').forEach(b=>b.onclick=()=>{
   const pics=[...cover.querySelectorAll('img')];
   const index=(pics.findIndex(pic=>pic.classList.contains('show'))+Number(b.dataset.turn)+pics.length)%pics.length;
   pics.forEach((pic,i)=>pic.classList.toggle('show',i===index));
   label()
 });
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
