// The same type hierarchy runs through the cover story, essays and contact page.
const studioEdition = (() => {
 const one=(root,s)=>root.querySelector(s),all=(root,s)=>Array.from(root.querySelectorAll(s));
 const num=i=>String(i).padStart(2,'0');
 const titles=['Red <em>Honesty</em>','Alipay <em>Wufu</em>','smart <em>FIT</em>'];
 // The second project has its own page outside the three dialog readers.
 const projectNo=index=>num([1,3,4][index]);
 // Retain the original src for full-resolution inspection. Small previews
 // share a filename with the source plate except for long print filenames.
 function prepare(root){
   const compact=matchMedia('(max-width: 900px)').matches;
   all(root,'img').forEach(img=>{
     const rail=img.closest('.proof-rail');
     const preview=img.closest('.scenes,.filmstrip');
     const key=img.getAttribute('src').split('/').pop().replace(/^.*页面_/,'ds-').replace(/\.jpg$/,'');
     if(rail || preview || compact){
       const thumb=rail || (compact && preview);
       img.srcset='images/reader/'+key+(thumb?'-thumb':'')+'.webp';
       img.addEventListener('error',()=>img.removeAttribute('srcset'),{once:true});
     }
     img.decoding='async';
     img.loading='lazy';
   });
 }
 const stills=journalData.cases.map(html=>{
   const template=document.createElement('template');template.innerHTML=html;
   return all(template.content,'img').map(im=>im.getAttribute('src'));
 });
 const topics=[['品牌判断','包装系统','空间落地'],['角色设定','节庆物料','活动现场'],['产品判断','工业设计','品牌与界面']];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const tag=(a,b,c)=>'<div class="imprint-row"><span>'+a+'</span><i>'+b+'</i><span>'+c+'</span></div>';
 const cue=name=>document.dispatchEvent(new CustomEvent('paper-sound',{detail:name}));
 function change(el,back=false){
  if(reduced.matches)return;
  el.getAnimations().forEach(a=>a.cancel());
  el.animate([{clipPath:back?'inset(0 100% 0 0)':'inset(0 0 0 100%)'},{clipPath:'inset(0)'}],{duration:490,easing:'cubic-bezier(.2,.74,.22,1)'});
 }
 function home(){
  const feature=document.querySelector('.feature'),related=document.querySelector('.related');
  one(feature,'.kicker').outerHTML=tag('01　 /　 封面手记','Field Notes','砀山　 ·　 2024 — 2025');
  one(feature,'.spread').insertAdjacentHTML('beforebegin','<a class="feature-name" href="#dangshan">'+titles[0]+'<span>↗</span></a>');
  const right=one(feature,'.rhs');
  one(right,'small').textContent='陈天翔　 /　 设计手记';
  const duo=one(feature,'.duo');
  const cap=one(feature,':scope>.cap');
  const fig2=duo.firstElementChild,fig3=duo.lastElementChild;
  for(const [i,a] of [fig2,fig3].entries()){
   const fig=document.createElement('figure');
   a.before(fig);fig.append(a);fig.insertAdjacentHTML('beforeend','<figcaption><i>Fig. 0'+(i+2)+'</i>'+(i?'砀山城市展厅':'鲜果系列包装')+'</figcaption>');
  }
  cap.remove();
  one(feature,'.lhs .cap').innerHTML='<i>Fig. 01</i>新年礼赠的两种表达';
  const link=one(right,'a');link.textContent='阅读完整案例　↗';
  duo.insertAdjacentHTML('beforeend','<p class="margin-note">同一个标志，<br>从包装走进城市空间。</p>');
  one(related,'.kicker').outerHTML=tag('03 — 04　/　项目选读','Selected Works','2017 — 2022');
  all(related,'.duo>a').forEach((a,i)=>{
   const heading=one(a,'h3'),desc=one(a,'p');
   a.classList.add(i?'tactile':'festival');
   const text=document.createElement('div');text.className='project-blurb';
   text.innerHTML='<span class="section-id">'+projectNo(i+1)+'　 /　 '+(i?'辅助产品设计':'节庆视觉系统')+'</span><div class="other-name">'+titles[i+1]+'</div>';
   text.append(heading,desc);
   text.insertAdjacentHTML('beforeend','<span class="read-link">翻阅项目　↗</span>');
   a.append(text);
   if(!i){
     const sequence=document.createElement('div');
     sequence.className='filmstrip';
     sequence.innerHTML=[3,5,11].map((n,j)=>'<figure><img loading="lazy" alt="" src="'+stills[1][n]+'"><figcaption><i>0'+(j+1)+'</i>'+['角色设定','场景设定','节庆物料'][j]+'</figcaption></figure>').join('');
     prepare(sequence);
     a.append(sequence)
   }
  });
  const ideas=document.querySelector('.ideas');
  one(ideas,'.kicker').outerHTML=tag('观点　/　01 — 05','Design Principles','方法想象');
  principlePlates(ideas);
  const about=document.getElementById('about');
  about.insertAdjacentHTML('afterbegin',tag('关于发起人','In Person','方法想象　 /　 陈天翔'));
  one(about,'small').innerHTML='Chen <i>Tianxiang</i>';
  const bio=one(about,':scope>div:last-child');
  const career=one(bio,'details');
  const name=one(bio,'h2');
  const line=one(bio,'small');
  const intro=document.createElement('div');
  intro.className='by-author';
  intro.append(name,line);
  one(about,'.imprint-row').after(intro);
  const caption=document.createElement('div');
  caption.className='interview';
  caption.innerHTML='<small>方法想象发起人　 /　 Founder</small><h3>为什么从品牌判断开始？</h3><p>先确定什么是对的，再讨论怎么做得漂亮。</p><a class="thread" href="#dangshan">从砀山项目看这次判断　↗</a>';
  bio.prepend(caption);
  const paragraphs=all(career,'p');
  one(career,'summary').textContent='方法想象关注什么？';
  const record=document.createElement('details');
  record.innerHTML='<summary>有哪些代表实践？</summary>';
  record.append(paragraphs[1]);career.after(record);
  const offers=document.getElementById('services');
  one(offers,'.kicker').outerHTML=tag('服务与合作','Studio Guide','方法想象');
  const title=one(offers,'h2');
  title.insertAdjacentHTML('beforebegin','<div class="guide-title">Studio<br><em>Services</em></div>');
  all(offers,'.switch-offer button').forEach((b,i)=>b.addEventListener('click',()=>{
   const label=one(offers,'.guide-title');
   label.innerHTML=['Studio<br><em>Services</em>','Design<br><em>Method</em>','Working<br><em>Together</em>'][i];
   change(label);
  }));
  const stages=all(offers,'.offer-list')[1];
  stages.classList.add('process');
  const register=document.createElement('div');register.className='register';
  register.setAttribute('aria-hidden','true');
  register.innerHTML=Array.from({length:5},(_,i)=>'<span><i>'+num(i+1)+'</i></span>').join('');
  one(offers,'.switch-offer').after(register);
  const highlight=n=>{all(register,'span').forEach((el,i)=>el.classList.toggle('inked',i<=n))};
  highlight(0);
  all(stages,'details').forEach((d,i)=>{
    d.addEventListener('pointerenter',()=>highlight(i));
    d.addEventListener('focusin',()=>highlight(i));
    d.addEventListener('toggle',()=>{if(d.open)highlight(i)})
  });
  const foot=document.getElementById('contact');
  one(foot,'.kicker').outerHTML=tag('联系　/　Contact','Colophon','<a href="#top">回到封面　↑</a>');
  one(foot,'small').insertAdjacentHTML('beforebegin','<a class="sign-off" href="#top">Method <i>Imagination</i><sup>®</sup></a>');
 }
 function story(paper,index,viewer,swipe){
  const hero=one(paper,'.case-detail-hero');
  const name=one(hero,'.project-name');
  const topImage=one(hero,'.case-detail-bg');
  const intro=one(hero,'.container');
  const media=all(paper,'.plate');
  // Wufu already opens on its campaign key visual. Keep the courtyard in the gallery.
  const target=media[[14,0,8][index]];
  const source=one(topImage,'.plate');
  const frame=target.parentElement;
  if(target!==source){
   const oldImage=one(source,'img');
   const placeholder=document.createComment('opening image');
   target.replaceWith(placeholder);source.replaceWith(target);placeholder.replaceWith(source);
   frame.querySelector('figcaption').innerHTML='<span>'+(index===0?'Identity':'Product')+'</span><span>'+oldImage.alt+'</span>';
  }
  one(target,'img').loading='eager';
  const kicker=one(hero,'.case-detail-kicker');kicker.remove();
  const title=document.createElement('div');title.className='chapter-type';
  title.innerHTML='<div>'+titles[index]+'</div><i>'+projectNo(index)+'</i>';
  const year=one(paper,'.case-detail-meta div:nth-child(2) dd').textContent;
  hero.prepend(title);
  hero.insertAdjacentHTML('afterbegin',tag('项目特写　 /　'+projectNo(index),'Method Imagination',year));
  name.innerHTML=['砀山区域公用品牌','支付宝「五福」','视障辅助产品设计'][index];
  const labels=topics[index];
  const chapters=all(paper,'.case-detail-intro');
  const toc=document.createElement('nav');toc.className='chapters';toc.setAttribute('aria-label','篇内目录');
  toc.innerHTML=labels.map((l,i)=>'<button><i>'+num(i+1)+'</i>'+l+' ↓</button>').join('');
  all(toc,'button').forEach((button,i)=>button.onclick=()=>{
   const next=chapters[i];
   viewer.scrollTo({top:viewer.scrollTop+next.getBoundingClientRect().top-82,behavior:reduced.matches?'instant':'smooth'});
   next.setAttribute('tabindex','-1');next.focus({preventScroll:true});
  });
  intro.append(toc);
  const meta=one(paper,'.case-detail-meta');
  ['委托方','年份','项目范围','承担角色'].forEach((s,i)=>all(meta,'dt')[i].insertAdjacentHTML('beforeend','<span>'+s+'</span>'));
  const grids=all(paper,'.case-detail-grid');
  // The opening swap must not strand an identity slide among architectural views.
  if(index===0)grids[0].append(frame);
  if(index===2)grids[2].prepend(frame);
  chapters.forEach((section,n)=>{
   const label=one(section,'.case-detail-label'),word=label.textContent.split('/')[1].trim().split(' ');
   const last=word.pop();
   label.innerHTML='<span>'+num(n+1)+'　/　'+labels[n]+'</span><strong>'+word.join(' ')+' <em>'+last+'</em></strong>';
   const copy=one(section,'.case-detail-copy');
   copy.querySelector('h2').classList.add('essay-heading');
  });
  all(paper,'.case-detail-principle').forEach((d,i)=>{
   const number=one(d,'span');number.textContent=['I','II','III'][i]+'.';
  });
  grids.forEach((grid,n)=>{
   const slides=all(grid,'figure');
   const wrap=document.createElement('div');
   wrap.className='proofs';wrap.dataset.part=n;
   const control=document.createElement('div');control.className='proof-control';
   const rail=document.createElement('div');rail.className='proof-rail';
   const controls='<div class="folio-count"><button data-shift="-1" aria-label="上一幅">←</button><span aria-live="polite"></span><button data-shift="1" aria-label="下一幅">→</button></div>';
   control.innerHTML='<div class="plate-note"><i>Fig. '+num(n+1)+'</i><h3>'+labels[n]+'</h3></div>'+controls;
   grid.before(wrap);wrap.append(grid,control);control.append(rail);
   let current=0;
   const select=(j,animate=true)=>{
    const prev=current;current=(j+slides.length)%slides.length;
    slides.forEach((fig,g)=>{
     fig.hidden=g!==current;
     rail.children[g].setAttribute('aria-pressed',g===current);
    });
    one(control,'.folio-count span').textContent=num(current+1)+'　/　'+num(slides.length);
    if(animate)one(slides[current],'img').loading='eager';
    if(animate&&prev!==current){
     change(slides[current],j<prev);
     cue('flip')
    }
   };
   slides.forEach((fig,i)=>{
    const img=one(fig,'img');
    const thumb=document.createElement('button');
    thumb.setAttribute('aria-label',img.alt);thumb.title=img.alt;
    const src=img.cloneNode(false);src.alt='';src.loading='lazy';
    thumb.append(src);rail.append(thumb);
    thumb.onclick=()=>select(i);
   });
   all(control,'[data-shift]').forEach(btn=>btn.onclick=()=>select(current+Number(btn.dataset.shift)));
   swipe(grid,dir=>select(current+dir));
   wrap.onkeydown=e=>{
    if(['ArrowLeft','ArrowRight'].includes(e.key)){
     e.preventDefault();select(current+(e.key==='ArrowLeft'?-1:1));rail.children[current].focus({preventScroll:true})
    }
   };
   prepare(rail);
   select(history.state?.pages?.[n] || 0,false);
  });
  // Retain one reading order for zoom, swiping and keyboard navigation.
  const sets=all(paper,'.proofs');
  function jump(set,n){
    one(set,'.proof-rail').children[n].click();
    const plate=one(set,'.case-detail-grid');
    plate.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'})
  }
  if(index===0){
    // Show the mark at two physical scales side by side.
    const essay=document.createElement('div');
    essay.className='field-diptych';
    essay.innerHTML='<figure><img src="'+stills[0][0]+'" loading="lazy" alt="砀山品牌标志"><figcaption>01　/　产地识别</figcaption></figure><figure><img src="'+stills[0][7]+'" loading="lazy" alt="果园与产地传播画面"><figcaption>02　/　户外传播</figcaption></figure>';
    prepare(essay);
    one(paper,'.case-detail-principles').before(essay);
    sets[2].classList.add('architecture');
  }else if(index===1){
    // A contact sheet for the Festival. Each frame opens its own plate.
    const scene=document.createElement('div');scene.className='scenes';
    [4,5,6].forEach((idx,i)=>{
      const key=document.createElement('button');
      key.innerHTML='<img loading="lazy" src="'+stills[1][idx]+'" alt=""><span><i>0'+(i+1)+'</i>'+['手稿','故事板','春节场景'][i]+'　↗</span>';
      key.onclick=()=>jump(sets[0],idx-1);
      scene.append(key);
    });
    prepare(scene);
    chapters[0].after(scene);
    sets.forEach(s=>s.classList.add('cinema'));
  }else{
    // Point the close-up links to the corresponding plate, without duplicating it.
    const specimen=document.createElement('div');
    specimen.className='specimen';
    specimen.innerHTML='<div><small>02　 /　 Interaction Study</small><h3>一次触摸，<br>一次确认。</h3><button>查看交互图解　↗</button></div><div class="hand"><img src="'+sources[28]+'" loading="lazy" alt="手指触摸与背夹使用示意"></div>';
    prepare(specimen);
    chapters[1].after(specimen);
    const i=all(sets[1],'figure img').findIndex(im=>im.getAttribute('src')===sources[28]);
    one(specimen,'button').onclick=()=>jump(sets[1],Math.max(0,i));
    sets.forEach(s=>s.classList.add('blueprint'));
  }
  const later=one(paper,'.next-study');
  one(later,'small').insertAdjacentHTML('afterend','<div class="next-name">'+(index===0?'Wang <em>Shuli</em>':titles[(index+1)%3])+'</div>');
  paper.classList.add('printed');
  if(!reduced.matches){
   const animation={duration:690,delay:120,easing:'cubic-bezier(.18,.74,.2,1)',fill:'backwards'};
   one(title,'div').animate([{opacity:.08,transform:'translateY(.26em)',letterSpacing:'-.105em'},{opacity:1,transform:'none',letterSpacing:'-.067em'}],animation);
   one(title,'i').animate([{opacity:0,transform:'translateY(-.16em)'},{opacity:1,transform:'none'}],{...animation,delay:250});
  }
 }
 return {home,story,prepare,projectNo};
})();
