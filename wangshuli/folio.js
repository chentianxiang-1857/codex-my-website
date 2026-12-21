const $=s=>document.querySelector(s),reduced=matchMedia('(prefers-reduced-motion: reduce)');
function reorder(){
 const letters=$('.swap').children;
 [0,2].forEach(i=>{const a=i===0?1:-1,el=letters[i];el.getAnimations().forEach(x=>x.cancel());
 const initial={transform:'translateX('+a*2+'em)'},final={transform:'translateX(0)'};
 el.animate(reduced.matches?[initial,final]:[initial,{...initial,offset:.33},{transform:'translate('+a+'em,'+(-.65*a)+'em) scale(.65)',offset:.665},final],{duration:2200,easing:reduced.matches?'steps(1,end)':'ease-in-out'})})
}
$('.replay').onclick=reorder;
if(!reduced.matches&&'IntersectionObserver'in window){
 const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){reorder();io.disconnect()}},{threshold:.96});io.observe($('.swap'))
}
$('#rotate').onclick=$('#spin').onclick=()=>{
 const b=$('#spin'),t=b.classList.toggle('turned');b.setAttribute('aria-pressed',t);
 $('#side').textContent=t?'02 / 02　角色面':'01 / 02　文字面';
 $('#rotate').innerHTML=(t?'转回文字面':'转到角色面')+' <span>↻</span>'
};
const box=$('dialog'),stage=$('dialog div');
document.querySelectorAll('[data-zoom],[data-art]').forEach(el=>el.onclick=()=>{
 const keys=el.dataset.art?.split(' '),image=el.querySelector('img');
 stage.replaceChildren();
 const assets=keys||[image.src];
 for(let k of assets){let im=new Image();im.alt=keys?['新店开张','王树梨店长','现点现做','这边请，快乐有座'][k.slice(-1)]||'开业贴纸设计稿':image.alt;im.src=keys?'media/'+k+'.webp':k;stage.append(im)}
 box.className=keys?'art':'full';box.showModal();box.scrollTo(0,0)
});
box.onclick=e=>{if(e.target===box||e.target===stage)box.close()};
// Place approved print art on the boards and sheet, including in the enlarged view.
const masters={
 'still':[['sticker',[149,78,804,41,864,924,181,958],1]],
 'interior':[['art2',[334,484,541,479,536,776,333,793],.91],['art3',[1123,470,1336,478,1335,795,1118,776],.90]]
};
function register(stageEl,key){
 if(!masters[key])return;
 stageEl.classList.add('proof');
 for(let [id,xy,light] of masters[key]){
  const img=new Image();img.src='media/'+id+'.webp';img.alt='';img.className='original';
  if(id==='sticker')img.style.filter='brightness(.966) saturate(.98)';
  else img.style.filter='brightness('+light+') sepia(.065) saturate(.91)';
  stageEl.append(img);
  const [x,y,r,t,a,b,l,d]=xy,dx=r-a,dy=t-b,ex=l-a,ey=d-b,fx=x-r+a-l,fy=y-t+b-d,det=dx*ey-ex*dy;
  const g=(fx*ey-ex*fy)/det,h=(dx*fy-fx*dy)/det;
  function place(){
   const scale=stageEl.clientWidth/1536;
   if(!scale)return;
   const w=Math.round(scale*Math.hypot(r-x,t-y)),H=Math.round(scale*Math.hypot(l-x,d-y));img.style.width=w+'px';img.style.height=H+'px';
   img.style.transform='matrix3d('+[(r-x+g*r)*scale/w,(t-y+g*t)*scale/w,0,g/w,(l-x+h*l)*scale/H,(d-y+h*d)*scale/H,0,h/H,0,0,1,0,x*scale,y*scale,0,1].join(',')+')';
  }
  const obs=new ResizeObserver(place);obs.observe(stageEl);place();
  if(stageEl===stage)box.addEventListener('close',()=>{obs.disconnect();stage.classList.remove('proof');stage.replaceChildren()},{once:true})
 }
}
for(let key of Object.keys(masters)){
 const el=$('.'+key+' .plate');register(el,key);
 el.addEventListener('click',()=>register(stage,key))
}
