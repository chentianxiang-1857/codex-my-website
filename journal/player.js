(() => {
  const mast = document.querySelector('.mast');
  const player = document.createElement('video');
  player.className = 'type-film';
  player.loop = true;
  player.playsInline = true;
  player.preload = 'metadata';
  const compact = matchMedia('(max-width: 700px)').matches;
  player.poster = 'journal/cover.jpg';
  player.src = compact ? 'journal/Typeset-compact.mp4' : 'journal/Typeset.mp4';
  player.setAttribute('aria-hidden', 'true');
  mast.append(player);
  const toolbar = document.createElement('div');
  toolbar.className = 'type-tools';
  toolbar.innerHTML = '<button class="type-audio"><i aria-hidden="true"><b></b><b></b><b></b><b></b><b></b></i><span></span></button><button class="type-play"><i aria-hidden="true"></i></button>';
  document.querySelector('.edit-top header nav').before(toolbar);
  const [audioBtn,playBtn] = toolbar.querySelectorAll('button');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const modal = document.querySelector('dialog');
  let hold = reduced.matches, wantsAudio = true, visible = false, ticket = 0;
  function update() {
    const action = player.paused ? '播放刊头' : '暂停刊头';
    playBtn.setAttribute('aria-label', action);
    playBtn.title = action;
    toolbar.classList.toggle('running', !player.paused);
    toolbar.classList.toggle('audible', !player.muted && !player.paused);
    const off = !wantsAudio;
    const caption = off ? '开启声音' : '关闭声音';
    audioBtn.querySelector('span').textContent = caption;
    audioBtn.setAttribute('aria-label',caption);
    audioBtn.title = caption;
  }
  async function run() {
    const seq = ++ticket;
    if (!visible || document.hidden || modal.open || document.documentElement.classList.contains('reading') || hold) {
      player.pause();
      update();
      return;
    }
    player.muted = !wantsAudio;
    try { await player.play(); }
    catch(e) {
      if(seq!==ticket) return;
      if (e.name === 'NotAllowedError' && !player.muted) {
        wantsAudio = false;
        sound = false;
        document.dispatchEvent(new Event('edition-sound'));
        player.muted = true;
        try { await player.play() } catch {}
      }
    }
    update();
  }
  function toggle() {
    hold = !player.paused;
    run();
  }
  window.pressPlayback = {
    get enabled(){return wantsAudio},
    set(on) {
      wantsAudio = Boolean(on);
      sound = wantsAudio;
      player.muted = !wantsAudio;
      const short = modal.querySelector('video');
      short.muted = !wantsAudio;
      update();
      document.dispatchEvent(new Event('edition-sound'));
    }
  };
  audioBtn.onclick = () => {
    window.pressPlayback.set(!wantsAudio);
    if (wantsAudio && player.paused) { hold=false; run(); }
  };
  modal.querySelector('.audio').addEventListener('click',()=>window.pressPlayback.set(!modal.querySelector('video').muted));
  playBtn.onclick = toggle;
  player.onclick = toggle;
  player.onplaying = player.onvolumechange = player.onpause = update;
  player.onerror = () => { player.hidden = true; toolbar.hidden = true; };
  reduced.onchange = () => {hold = reduced.matches; run()};
  const observer = new IntersectionObserver(([entry])=>{
    visible = entry.intersectionRatio > .1;
    run();
  },{threshold:[0,.1]});
  observer.observe(mast);
  document.addEventListener('visibilitychange',run);
  new MutationObserver(run).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  new MutationObserver(run).observe(modal,{attributes:true,attributeFilter:['open']});
  update();
})();
