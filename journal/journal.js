(() => {
 const $=(s,root=document)=>root.querySelector(s);
 const $$=(s,root=document)=>[...root.querySelectorAll(s)];
 const data=journalData;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const number=n=>String(n).padStart(2,'0');
 const top=$('.edit-top');
 const links=document.createElement('div');
 links.className='proof-links';
 links.innerHTML='<a href="#consult">品牌自检 ↗</a><a href="classic.html">切换经典版 ⇄</a>';
 const picture=$('.profile picture');
 const nav=$('.edit-top nav');
 nav.querySelector('.aboutnav').insertAdjacentHTML('afterend','<a class="service-nav" href="#services">服务</a>');
 const band=document.createElement('div');
 band.className='reading-band';
 band.innerHTML=$('.mark').outerHTML+nav.outerHTML+'<div class="reading-line"></div>';
 const switcher=$('header .edition').cloneNode(true);
 band.append(switcher);
 document.body.append(band);
 const line=$('.reading-line');
 const indexButton=document.createElement('button');
 indexButton.className='index-button';indexButton.innerHTML='目录　<span>＋</span>';indexButton.setAttribute('aria-expanded','false');
 nav.after(indexButton);
 const menu=document.createElement('nav');menu.className='index-menu';menu.hidden=true;
 menu.setAttribute('aria-label','特刊目录');
 for(const [i,item] of $$('a',nav).entries()){
  const a=item.cloneNode(true);a.removeAttribute('class');
  a.insertAdjacentHTML('afterbegin','<i>'+number(i+1)+'</i>');menu.append(a);
 }
 indexButton.after(menu);
 function menuState(on){
  menu.hidden=!on;
  indexButton.setAttribute('aria-expanded',String(on));
  indexButton.querySelector('span').textContent=on?'−':'＋'
 }
 indexButton.onclick=()=>menuState(menu.hidden);
 document.addEventListener('click',e=>{if(!menu.hidden&&!indexButton.contains(e.target))menuState(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){menuState(false);indexButton.focus()}});
 window.addEventListener('resize',()=>menuState(false));
 function progress(){
  const r=top.getBoundingClientRect();
  const shown=r.bottom<94;
  if(shown!==band.classList.contains('docked')){
   band.classList.toggle('docked',shown);
   band.inert=!shown;
  }
  if(!shown)return;
  line.style.transform='scaleX('+Math.min(1,scrollY/(document.documentElement.scrollHeight-innerHeight))+')';
  let current='work';
  for(const key of ['principles','about','services','contact'])if($('#'+key).getBoundingClientRect().top<innerHeight*.42)current=key;
  if(Math.ceil(scrollY+innerHeight)>=document.documentElement.scrollHeight-1)current='contact';
  if(band.dataset.current!==current){
   band.dataset.current=current;
   const anchors={work:'cases',principles:'method'};
   switcher.href='classic.html#'+(anchors[current]||current);
   $$('nav a',band).forEach(el=>el.classList.toggle('on',el.hash==='#'+current))
  }
 }
 band.inert=true;window.addEventListener('scroll',progress,{passive:true});window.addEventListener('resize',progress);
 const titles=['砀山区域公用品牌','支付宝「五福」','smart FIT'];
 const hashes=['dangshan','wufu','smartfit','consult'];
 const coverFiles=[sources[46],sources[20],sources[29]];
 const character=$('.character-link');
 if(new URLSearchParams(location.search).get('preview')==='2027')character.search='?preview=2027';
 const accents=['#bd321b','#ad202c','#234093'];
 const profile=$('#about>div');
 profile.innerHTML='<small>发起人　/　FOUNDER</small><h2>陈天翔</h2><p>'+data.bio[0]+'</p><details><summary>更多个人经历</summary>'+data.bio.slice(1).map(t=>'<p>'+t+'</p>').join('')+'</details><a class="link" href="#contact">联系陈天翔 ↗</a>';
 const method=[
 ['诊断','Diagnosis','理清品牌现状、目标人群、竞争环境与核心问题'],
 ['判断','Judgment','确立品牌定位、价值主张与视觉策略方向'],
 ['系统','System','搭建可复用的视觉识别系统与应用规范'],
 ['生成','Generation','基于系统生成包装、物料与传播内容'],
 ['落地','Delivery','交付完整手册、培训团队、持续迭代优化']
 ];
 const offer=document.createElement('section');
 offer.className='frame offers';offer.id='services';
 const accordions=(items)=>items.map(([name,desc,meta],i)=>'<details><summary><small>'+number(i+1)+'</small>'+name+'</summary><div><p>'+desc+'</p>'+meta+'</div></details>').join('');
 offer.innerHTML='<div class="kicker"><span>服务与合作</span><span>STUDIO SERVICES</span></div><div class="offer-grid"><div><h2>如何一起工作？</h2><div class="switch-offer"><button aria-pressed="true">核心服务</button><button aria-pressed="false">工作方法</button><button aria-pressed="false">合作方式</button></div></div><div class="offer-list">'+accordions(data.services.slice(0,5))+'</div><div class="offer-list" hidden>'+accordions(method.map(([word,en,desc])=>[word+'　<em>'+en+'</em>',desc,'']))+'</div><div class="offer-list" hidden>'+accordions(data.services.slice(5))+'</div></div>';
 $('#contact').before(offer);
 $$('.switch-offer button').forEach((button,index)=>button.onclick=()=>{
  $$('.switch-offer button').forEach((b,i)=>b.setAttribute('aria-pressed',index===i));
  $$('.offer-list').forEach((o,i)=>o.hidden=index!==i)
 });
 $('.manifest h2').innerHTML='让商业<wbr><span>美而简单。</span>';
 const footer=$('#contact');
 footer.innerHTML='<div class="kicker"><span>联系　/　CONTACT</span><a href="#top">回到封面　↑</a></div><h2>一起聊聊你的品牌。</h2><div class="contact"><a class="link" href="mailto:childe-chan@qq.com">childe-chan@qq.com ↗</a><button class="link wechat">微信　175539951 ⧉</button><a class="link" href="diagnosis.html">开始品牌预诊 ↗</a></div><small>© 方法想象®　 METHOD IMAGINATION</small>';
 footer.append(links);
 $('.wechat').onclick=async e=>{
  const b=e.currentTarget;
  try{await navigator.clipboard.writeText('175539951');b.textContent='微信号已复制'}
  catch{b.textContent='微信号　175539951';window.getSelection().selectAllChildren(b)}
  setTimeout(()=>b.textContent='微信　175539951 ⧉',2500)
 };
 const storyLinks=$$('a[href$="dangshan.html"],a[href$="wufu.html"],a[href$="smartfit.html"]');
 for(const a of storyLinks)a.href='#'+a.getAttribute('href').split('/').pop().split('.')[0];
 $('.feature .lhs').insertAdjacentHTML('afterbegin','<a href="#dangshan"></a>');
 $('.feature .lhs a').append($('.feature .lhs picture'));
 $('.feature .duo').querySelectorAll('picture').forEach(img=>{
  const a=document.createElement('a');a.href='#dangshan';img.before(a);a.append(img)
 });
 $$('.related a').forEach(a=>{
  const photo=$('picture',a),frame=document.createElement('div');
  frame.className='workshot';photo.before(frame);frame.append(photo);
  a.insertAdjacentHTML('beforeend','<span class="go-work" aria-hidden="true">↗</span>')
 });
 picture.insertAdjacentHTML('beforebegin','<div class="portrait-frame"></div>');
 $('.portrait-frame').append(picture);
 const viewer=document.createElement('dialog');
 viewer.className='folio';viewer.setAttribute('aria-label','项目阅读');
 const zoom=document.createElement('dialog');
 zoom.className='enlarge';zoom.setAttribute('aria-label','大图浏览');
 document.body.append(viewer,zoom);
 zoom.innerHTML='<div class="zoom-tools"><button data-n="-1" aria-label="上一张图片">←</button><span aria-live="polite"></span><button data-n="1" aria-label="下一张图片">→</button><button class="exit-zoom" aria-label="关闭大图">×</button></div><div class="print-window" tabindex="0" aria-label="图片细节，可轻触放大"><img alt="" draggable="false"></div><div class="print-caption"><p></p><button class="scale-key" aria-pressed="false">放大细节　＋</button></div>';
 let items=[],slide=0;
 const stage=$('.print-window',zoom),detail=$('.scale-key',zoom),full=$('img',stage);
 function magnify(point){
  const rect=full.getBoundingClientRect();
  const target=point&&point.clientX?[point.clientX,point.clientY]:[rect.left+rect.width/2,rect.top+rect.height/2];
  const x=(target[0]-rect.left)/rect.width,y=(target[1]-rect.top)/rect.height;
  const on=stage.classList.toggle('inspecting');
  detail.textContent=on?'适应屏幕　−':'放大细节　＋';
  detail.setAttribute('aria-pressed',String(on));
  if(on){
   stage.scrollTo({left:x*full.clientWidth-stage.clientWidth/2,top:y*full.clientHeight-stage.clientHeight/2})
  }
 }
 detail.onclick=()=>magnify();
 let drag;
 stage.onpointerdown=e=>{
   if(e.pointerType!=='mouse'||!stage.classList.contains('inspecting'))return;
   drag=[e.clientX,e.clientY,stage.scrollLeft,stage.scrollTop];stage.setPointerCapture(e.pointerId)
 };
 stage.onpointermove=e=>{
   if(!drag||!e.buttons)return;
   stage.scrollTo(drag[2]+drag[0]-e.clientX,drag[3]+drag[1]-e.clientY)
 };
 stage.onpointercancel=()=>drag=null;
 stage.onclick=e=>{
   if(drag&&Math.hypot(drag[0]-e.clientX,drag[1]-e.clientY)>4){drag=null;return}
   drag=null;
   if(e.target===full||stage.classList.contains('inspecting')){
    magnify(e);document.dispatchEvent(new CustomEvent('paper-sound',{detail:'select'}))
   }else zoom.close()
 };
 stage.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();detail.click()}};

 const flick=(element,action)=>{
  let start;
  element.addEventListener('touchstart',e=>start=e.touches.length===1?e.touches[0]:null,{passive:true});
  element.addEventListener('touchend',e=>{
   if(!start)return;
   const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
   if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)action(dx>0?-1:1);start=null
  },{passive:true})
 };
 function show(n){
  if(stage.classList.contains('inspecting'))magnify();
  slide=(n+items.length)%items.length;
  const source=items[slide],view=$('img',zoom);
  const figure=source.closest('figure');
  if(figure&&figure.hidden){
   const parent=figure.closest('.proofs');
   const i=parent?$$('figure',parent).indexOf(figure):-1;
   if(parent)$$('.proof-rail button',parent)[i]?.click();
  }
  view.src=source.src;view.alt=source.alt;$('p',zoom).textContent=source.alt;
  $('.zoom-tools>span').textContent=number(slide+1)+'　/　'+number(items.length);
  const enter=!zoom.open;
  if(enter)zoom.showModal();
  if(enter&&!reduce.matches){
   const r=source.parentElement.getBoundingClientRect(),b=stage.getBoundingClientRect();
   if(r.width)stage.animate([
     {transform:'translate('+(r.left+r.width/2-innerWidth/2)+'px,'+(r.top+r.height/2-b.top-b.height/2)+'px) scale('+r.width/b.width+')'},
     {transform:'none'}],{duration:430,easing:'cubic-bezier(.18,.76,.25,1)'})
  }
  if(!reduce.matches)view.animate([{opacity:.45,transform:'scale(.99)'},{opacity:1,transform:'scale(1)'}],{duration:265});
 }
 flick(zoom,n=>{
   if(stage.classList.contains('inspecting'))return;
   show(slide+n);document.dispatchEvent(new CustomEvent('paper-sound',{detail:'flip'}))
 });
 $$('[data-n]',zoom).forEach(b=>b.onclick=()=>show(slide+Number(b.dataset.n)));
 $('.exit-zoom').onclick=()=>zoom.close();
 zoom.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();show(slide+(e.key==='ArrowRight'?1:-1))}};
 zoom.onclick=e=>{if(e.target===zoom)zoom.close()};
 function article(index){
  const next=(index+1)%3;
  viewer.style.setProperty('--accent',accents[index]);
  const paper=$('.leaves',viewer);
  // Set sizes before the HTML becomes live. The zoom viewer still uses img.src.
  const pages=document.createElement('template');
  pages.innerHTML=data.cases[index];
  const following=document.createElement('a');
  following.className='next-study';
  if(index===0){
   following.href=character.href;
   following.innerHTML='<small>下一项目　/　02</small><strong>王树梨 ↗</strong><img loading="lazy" src="wangshuli/media/hero-s.webp" width="850" height="816" alt="">';
   studioEdition.prepare(pages.content);
   pages.content.append(following);
  }else{
   following.href='#'+hashes[next];
   following.innerHTML='<small>下一项目　/　'+studioEdition.projectNo(next)+'</small><strong>'+titles[next]+' ↗</strong><img loading="lazy" src="'+coverFiles[next]+'" alt="">';
   pages.content.append(following);
   studioEdition.prepare(pages.content);
  }
  paper.replaceChildren(pages.content);
  $('.case-detail-kicker',paper).insertAdjacentHTML('beforebegin','<div class="project-name"><em>'+studioEdition.projectNo(index)+'</em>'+titles[index]+'</div>');
  items=$$('img:not(.next-study img)',paper);
  items.forEach((im,i)=>{
   const button=document.createElement('button');
   button.className='plate';button.setAttribute('aria-label','放大查看'+im.alt);
   im.before(button);button.append(im);button.onclick=()=>show(i)
  });
  const spreads=$$('.case-detail-grid',paper);
  paper.dataset.index=index;
  if(index===0){
   const table=document.createElement('div');
   table.className='comparison';
   table.innerHTML='<div class="compare"><img loading="lazy" src="'+sources[14]+'" alt="砀山阳光玫瑰葡萄包装"><img loading="lazy" src="'+sources[13]+'" alt="砀山油桃包装"><div class="seam"><b>↔</b></div><input type="range" aria-label="拖动对照油桃与葡萄包装" min="0" max="100" value="50"></div><figcaption>油桃　 /　 阳光玫瑰<span>拖动分界线，对照标志与色彩</span></figcaption>';
   studioEdition.prepare(table);
   spreads[1].before(table);
   const slider=$('input',table);
   slider.oninput=()=>slider.parentElement.style.setProperty('--split',slider.value+'%');
  }
  const actions=$('.case-detail-actions',paper);
  actions.innerHTML='<a href="#top" class="reader-home">回到首页 ↑</a><a href="#contact">预约沟通 ↗</a>';
  studioEdition.story(paper,index,viewer,flick);
  items=$$('.plate img',paper);
  items.forEach((img,i)=>img.parentElement.onclick=()=>show(i));
  readerObserver=observe(paper,viewer);
 }
 function diagnostic(){
  viewer.style.setProperty('--accent','#b72a1b');
  const paper=$('.leaves',viewer);
  paper.innerHTML='<div class="question"><div><small>品牌自检　/　SELF CHECK</small><h1>先判断品牌<br>卡在哪一段。</h1><p>选出符合现状的描述，可多选。<br>仅在本页计算，不发送信息。</p></div><div class="answers"></div></div>';
  const answers=$('.answers',paper);
  const selected=data.questions.map(()=>new Set());
  function draw(step){
   if(step===4){
    const max=Math.max(...selected.map(s=>s.size));
    answers.innerHTML='<small>自检结果　/　SUMMARY</small>'+(max?selected.map((s,i)=>s.size===max?'<h2>'+data.suggestions[i].label+'</h2><p>'+data.suggestions[i].diagnosis+'</p><p>'+data.suggestions[i].suggestions[0]+'</p>':'').join(''):'<h2>还可以再看看。</h2><p>你还没有勾选具体情况，目前无法判断。可以返回自检，或直接联系陈天翔。</p>')+'<div class="qa-buttons"><button data-edit>返回修改</button><a href="diagnosis.html">填写品牌预诊 ↗</a></div>';
    $('[data-edit]',answers).onclick=()=>draw(0)
   }else{
    answers.innerHTML='<small>'+number(step+1)+'　/　04</small><h2>'+data.suggestions[step].label+'</h2>'+data.questions[step].map((q,i)=>'<label><input type="checkbox" '+(selected[step].has(i)?'checked':'')+'>'+q+'</label>').join('')+'<div class="qa-buttons"><button data-prev '+(!step?'disabled':'')+'>← 上一步</button><button data-next>'+(step===3?'查看结果':'下一步')+' →</button></div>';
    $$('input',answers).forEach((el,i)=>el.onchange=()=>selected[step][el.checked?'add':'delete'](i));
    $('[data-prev]',answers).onclick=()=>draw(step-1);$('[data-next]',answers).onclick=()=>draw(step+1)
   }
   if(!reduce.matches)answers.animate([{opacity:.3,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],{duration:260});
   if(answers.getBoundingClientRect().top<54)viewer.scrollTop+=answers.getBoundingClientRect().top-70;
  }
  draw(0)
 }
 let currentPage='',closing=null,readerObserver=null;
 const baseTitle=document.title;
 const fromCharacter=document.referrer.startsWith(new URL('wangshuli/',location.href).href);
 if(fromCharacter&&history.length>1&&hashes.includes(location.hash.slice(1))&&!history.state){
  history.replaceState({book:true},'',location.href);
 }
 function saveReader(){
  if(!currentPage)return;
  const pages=$$('.proof-rail',viewer).map(el=>$$('button',el).findIndex(b=>b.getAttribute('aria-pressed')==='true'));
  history.replaceState({...history.state,folioY:viewer.scrollTop,pages},'',location.href)
 }
 function closePage(home=false){
  if(closing)closing.cancel();
  if(home){
   for(const a of viewer.getAnimations())a.cancel();
   window.scrollTo({top:0,behavior:'instant'});
   progress();
  }
  if(zoom.open)zoom.close();
  readerObserver?.disconnect();currentPage='';document.title=baseTitle;
  if(!viewer.open)return;
  function finish(){
   viewer.close();document.documentElement.classList.remove('reading');closing=null;
   if(home){
    window.scrollTo({top:0,behavior:'instant'});
    $('.edit-top .mark').focus({preventScroll:true});
    return
   }
   const target=location.hash&&document.getElementById(location.hash.slice(1));
   if(target&&['#contact','#work','#top'].includes(location.hash)&&history.state?.jump)target.scrollIntoView();
  }
  if(reduce.matches)return finish();
  closing=viewer.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:home?'inset(0 0 100% 0)':'inset(0 0 0 100%)'}],{duration:home?490:390,easing:'cubic-bezier(.7,0,.25,1)'});
  closing.onfinish=finish
 }
 function openPage(key,origin){
  const index=hashes.indexOf(key);
  if(index<0)return closePage();
  if(closing){closing.cancel();closing=null}
  for(const a of viewer.getAnimations())a.cancel();
  if(zoom.open)zoom.close();
  readerObserver?.disconnect();
  const isNew=!viewer.open;

  currentPage=key;
  document.title=(titles[index]||'品牌自检')+' · 方法想象®';
  viewer.innerHTML='<div class="reader-head"><button data-dismiss>← 返回</button><a href="#top" class="reader-home">首页</a><span>'+ (titles[index]||'品牌自检')+'</span><a href="#contact">联系 ↗</a><i></i></div><div class="leaves"></div>';
  if(index===3)diagnostic();
  else{
   article(index);
   $('.reader-head',viewer).insertAdjacentHTML('beforeend','<a class="edition" href="'+key+'.html" aria-label="用经典版阅读这个案例">经典版</a>')
  }
  if(isNew){document.documentElement.classList.add('reading');viewer.showModal()}
  viewer.scrollTo({top:history.state?.folioY||0,behavior:'instant'});
  $('.reader-head button').focus({preventScroll:true});
  if(!reduce.matches){
   const box=origin?.getBoundingClientRect();
   const clip=box&&box.bottom>0&&box.top<innerHeight?
     'inset('+[box.top,innerWidth-box.right,innerHeight-box.bottom,box.left].map(n=>Math.max(n,0)+'px').join(' ')+')':'inset(0 0 0 100%)';
   viewer.animate([{clipPath:clip},{clipPath:'inset(0 0 0 0)'}],{duration:510,easing:'cubic-bezier(.22,.72,.2,1)'});
   $('.leaves',viewer).animate([{transform:'translateX(3.5vw)'},{transform:'translateX(0)'}],{duration:700,easing:'cubic-bezier(.18,.75,.16,1)'})
  }
 }
 viewer.onscroll=()=>{const i=$('.reader-head i',viewer);if(i)i.style.transform='scaleX('+(viewer.scrollTop/Math.max(1,viewer.scrollHeight-viewer.clientHeight))+')'};
 function dismiss(){
  if(history.state?.book)history.back();
  else{history.replaceState(null,'','#top');closePage(true)}
 }
 viewer.oncancel=e=>{e.preventDefault();dismiss()};
 document.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
  if(closing&&viewer.contains(e.target)){e.preventDefault();return}
  if(e.target.closest('[data-dismiss]')){dismiss();return}
  const a=e.target.closest('a');if(!a)return;
  const key=a.hash.slice(1);
  if(a.href===character.href){saveReader();return}
  if(viewer.contains(a)&&key==='top'){
   e.preventDefault();saveReader();history.pushState(null,'','#top');closePage(true)
  }else if(hashes.includes(key)&&a.pathname===location.pathname){
   e.preventDefault();saveReader();
   history.pushState({book:true},'','#'+key);openPage(key,a.closest('.related,.feature')?$('img',a):null);
  }else if(viewer.contains(a)&&key==='contact'){
   e.preventDefault();saveReader();history.pushState({jump:true},'','#contact');closePage()
  }
 });
 window.addEventListener('popstate',()=>{const key=location.hash.slice(1);if(hashes.includes(key)||viewer.open)openPage(key)});
 function observe(container,root){
  if(reduce.matches)return;
  const obs=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){
    obs.unobserve(e.target);
    if(!e.target.isConnected)continue;
    if(e.target.matches('.feature-name,.other-name,.guide-title,.sign-off,.case-detail-label')){
     const italic=e.target.querySelector('em,i');
     if(italic){
      italic.animate([{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0)'}],{duration:600,delay:130,fill:'backwards',easing:'cubic-bezier(.2,.7,.18,1)'})
     }
    }
    const pic=e.target.matches('.comparison,.plate,.workshot,.lhs a,.feature .duo a,.portrait-frame');
    e.target.animate(pic?[{clipPath:'inset(0 0 98% 0)'},{clipPath:'inset(0)'}]:[{opacity:.08,transform:'translateY(23px)'},{opacity:1,transform:'translateY(0)'}],{duration:pic?780:570,easing:'cubic-bezier(.2,.76,.25,1)'})
   }
  },{root,rootMargin:'0px 0px -4% 0px'});
  for(const el of $$('.filmstrip figure,.scenes button,.field-diptych figure,.specimen,.by-author,.feature .lhs a,.feature .duo a,.rhs,.workshot,.portrait-frame,.profile>div:last-child,.manifest>div,.offer-grid>div,.case-detail-copy,.case-detail-principle,.proofs,.comparison,.next-study,.kicker,.imprint-row,.feature-name,.other-name,.guide-title,.sign-off,.case-detail-label',container))obs.observe(el)
  return obs;
 }
 studioEdition.home();
 // Bookmarks from before the redesign and the shared diagnosis form.
 const oldTarget={'#hero':'#top','#cases':'#work','#method':'#services'}[location.hash];
 if(oldTarget){
   if(location.hash==='#method')$('.switch-offer button:nth-child(2)').click();
   history.replaceState(history.state,'',location.pathname+location.search+oldTarget);
   $(oldTarget).scrollIntoView({behavior:'instant'})
 }
 observe($('main'),null);
 progress();
 if(hashes.includes(location.hash.slice(1)))openPage(location.hash.slice(1));
})();
