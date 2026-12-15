// Five moving plates. Every plate has one red point, a common set of registration
// marks and a short settling time. Only run while the plate is on the page.
function principlePlates(section) {
 const holder = section.querySelector('.manifest>div');
 const strip = document.createElement('div');
 strip.className='type-index';
 strip.innerHTML='<span>01</span><em>Judgment</em>';
 const canvas=document.createElement('canvas');
 canvas.className='engraving';
 canvas.setAttribute('aria-hidden','true');
 holder.prepend(strip,canvas);
 const pen=canvas.getContext('2d');
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 const titles=['Judgment','Order','Honesty','Clarity','Surprise'];
 const list=[...section.querySelectorAll('details')];
 const red='#ff5133', white='#fff9ea', tau=2*Math.PI;
 const smooth=k=>k*k*(3-2*k);
 const clamp=k=>Math.min(1,Math.max(0,k));
 function line(x,y,X,Y,a=.5,w=1,c=white){
   pen.beginPath();pen.moveTo(x,y);pen.lineTo(X,Y);
   pen.globalAlpha=a;pen.lineWidth=w;pen.strokeStyle=c;pen.stroke()
 }
 function dot(x,y,r,a=1,c=white){
   pen.beginPath();pen.arc(x,y,r,0,tau);pen.globalAlpha=a;pen.fillStyle=c;pen.fill()
 }
 function light(x,y){
   const glow=pen.createRadialGradient(x,y,0,x,y,105);
   glow.addColorStop(0,'#ff452197');glow.addColorStop(.28,'#f831132e');glow.addColorStop(1,'#ea2f0f00');
   dot(x,y,105,1,glow);dot(x,y,9,1,red);dot(x-1,y-1,4,.98,'#ffe8c7')
 }
 // Coordinates in a 900 × 500 plate.
 function judgment(p){
   const x=385+190*p;
   for(let i=-33;i<=33;i++){
     const v=i/33, a=Math.abs(v);
     const y=250+206*v, end=250+v*149*(1-p);
     const left=58+175*v*v;
     line(left,y,x,end,.3+.5*(1-a),1.1);
     line(x,end,831-47*v*v,250+v*196,.31-.22*p,1);
     dot(left,y,1.4,.68)
   }
   line(23,250,876,250,1,2.3,red);light(x,250)
 }
 function order(p){
   for(let row=0;row<9;row++){
     const t=smooth(clamp(p*1.5-row*.062));
     const y=62+row*47;
     line(72,y,830,y,.07+.22*t);
     for(let col=0;col<15;col++){
       const x=100+col*50;
       if(!row)line(x,39,x,461,.1+.14*p);
       const u=x+Math.cos(row*1.9+col*.2)*43*(1-t),v=y+Math.sin(col*2.6+row*.3)*34*(1-t);
       if(row===4&&col===7)continue;
       const size=4+6*t*(col%3===1);
       line(u-size,v,u+size,v,.52+.31*(col%3===1),2.1);
       dot(u,v,2.6,.95)
     }
   }
   line(450,38,450,462,.85,1.8,red);light(450,250)
 }
 function honesty(p){
   const sep=14+p*44;
   for(let j=3;j>=-3;j--){
     const cx=450+sep*j,cy=250-15*j;
     const k=1-j*.051;
     const corner=(x,y)=>[cx+90*x*k,cy+119*y*k+36*x*k];
     for(let i=0;i<=32;i++){
       const x=i/16-1, rim=i===0||i===32;
       line(...corner(x,-1),...corner(x,1),rim?.87:.12+(3-j)*.025,rim?1.6:1)
     }
     for(let y of [-1,1])line(...corner(-1,y),...corner(1,y),.8,1.45);
   }
   line(47,354,855,146,.9,1.6,red);light(450,250)
 }
 function clarity(p){
   const end=235+500*p;
   for(let j=-15;j<=15;j++){
     pen.beginPath();
     for(let x=35;x<=870;x+=3){
       const u=(x-35)/835;
       const w=clamp((end-x)/460);
       const amp=Math.sin(Math.PI*u)**.72;
       const y=250+amp*(w*145*Math.sin(u*21+j*.12)+j*4.5*w+(1-w)*102*Math.sin(u*5.4));
       pen.lineTo(x,y)
     }
     pen.globalAlpha=j===0?1:.5;pen.lineWidth=j===0?3:1.05;pen.strokeStyle=j===0?red:white;pen.stroke()
   }
   const u=(end-35)/835;
   light(end,250+Math.sin(Math.PI*u)**.72*102*Math.sin(u*5.4))
 }
 function surprise(p){
   for(let i=0;i<120;i++){
     const a=(i/120-.125)*tau, x=Math.cos(a),y=Math.sin(a);
     const u=Math.min(i,120-i);
     const r=180+28*Math.cos(3*a+.76);
     const s=r-45-30*Math.cos(a*2);
     const length=1+Math.exp(-u*u/24)*p*.38;
     line(418+s*x,262+s*y,418+r*x*length,262+r*y*length,i%5?.68:1,i%5?1.8:3)
   }
   const d=192+145*p;
   line(418,262,418+d*.707,262-d*.707,1,2.1,red);
   light(418+d*.707,262-d*.707)
 }
 const plates=[judgment,order,honesty,clarity,surprise];
 let active=0,visible=false,start=0,raf=0;
 function paint(time){
   raf=0;
   const k=still.matches?1:clamp((time-start)/1660);
   const p=active===3?1-smooth(k):smooth(k);
   pen.setTransform(canvas.width/900,0,0,canvas.height/500,0,0);
   pen.clearRect(0,0,900,500);
   for(const x of [11,889])for(const y of [11,489]){
     line(x-8,y,x+8,y,.53);line(x,y-8,x,y+8,.53)
   }
   for(let i=0;i<=80;i++){
     const x=90+i*9;
     line(x,486,x,486-(i%10?4:12),i%10?.23:.65);
   }
   plates[active](p);
   if(visible&&k<1)raf=requestAnimationFrame(paint)
 }
 function run(restart=false){
   cancelAnimationFrame(raf);
   if(!visible||document.hidden||document.querySelector('dialog[open]'))return;
   if(restart)start=performance.now();
   raf=requestAnimationFrame(paint)
 }
 new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting;run(visible)
 },{threshold:.12}).observe(canvas);
 new ResizeObserver(()=>{
   const width=Math.round(canvas.clientWidth*Math.min(2.5,devicePixelRatio));
   canvas.width=width;canvas.height=Math.round(width*5/9);run()
 }).observe(canvas);
 const modalObserver=new MutationObserver(()=>run());
 document.querySelectorAll('dialog').forEach(el=>modalObserver.observe(el,{attributes:true,attributeFilter:['open']}));
 document.addEventListener('visibilitychange',()=>run());
 still.addEventListener('change',()=>run());
 function choose(i,force){
   if(i===active&&!force)return;
   if(!still.matches&&visible&&active!==i){
     canvas.getAnimations().forEach(a=>a.cancel());
     canvas.animate([{opacity:.12},{opacity:1}],{duration:340,easing:'ease-out'})
   }
   active=i;
   list.forEach((row,n)=>row.open=i===n);
   strip.firstChild.textContent='0'+(i+1);
   strip.lastChild.textContent=titles[i];
   if(!still.matches){
     strip.getAnimations().forEach(a=>a.cancel());
     strip.animate([{opacity:.45,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:300});
   }
   run(true)
 }
 let dwell;
 list.forEach((row,i)=>{
   const summary=row.querySelector('summary');
   summary.addEventListener('pointermove',e=>{
     if(e.pointerType!=='mouse'||(!e.movementX&&!e.movementY)||!matchMedia('(hover:hover)').matches)return;
     clearTimeout(dwell);dwell=setTimeout(()=>choose(i),175)
   });
   summary.addEventListener('pointerleave',()=>clearTimeout(dwell));
   summary.addEventListener('click',e=>{
     e.preventDefault();clearTimeout(dwell);choose(i,true);
     if(canvas.getBoundingClientRect().bottom<110)strip.scrollIntoView({block:'start',behavior:still.matches?'instant':'smooth'});
   });
 });
}
