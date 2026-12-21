(() => {
  const menu=document.querySelector('.toc');
  const back=document.querySelector('.back');
  const film=document.querySelector('video');
  const root=new URL('../',location.href);
  const ref=document.referrer && new URL(document.referrer);
  const internal=ref && ref.origin===root.origin &&
    ['', 'index.html', 'classic.html', 'dangshan.html'].some(path=>new URL(path,root).pathname===ref.pathname);
  if(internal && history.length>1){
    back.onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      history.back();
    };
  }
  if(new URLSearchParams(location.search).get('preview')==='2027'){
    document.querySelectorAll('a[href^="../#"]').forEach(link=>link.search='?preview=2027');
  }
  function expand(open){
    menu.setAttribute('aria-expanded',String(open));
    menu.querySelector('span').textContent=open?'−':'＋';
  }
  menu.onclick=()=>expand(menu.getAttribute('aria-expanded')!=='true');
  document.addEventListener('click',e=>{
    if(!menu.contains(e.target))expand(false);
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){
      expand(false);
      menu.focus();
    }
  });
  // Chapter links keep a single history entry so Back returns to the referring work.
  document.querySelectorAll('a[href^="#"]').forEach(link=>link.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    const target=document.querySelector(link.hash);
    if(!target)return;
    e.preventDefault();
    history.replaceState(history.state,'',link.hash);
    target.scrollIntoView();
    target.tabIndex=-1;
    target.focus({preventScroll:true});
  });
  window.addEventListener('pagehide',()=>film.pause());
  document.addEventListener('visibilitychange',()=>{if(document.hidden)film.pause()});
})();
