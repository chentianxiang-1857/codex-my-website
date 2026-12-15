(() => {
  const mast = document.querySelector('.mast');
  const player = document.createElement('video');
  player.className = 'type-film';
  player.loop = true;
  player.playsInline = true;
  player.preload = 'metadata';
  const compact = matchMedia('(max-width: 700px)').matches;
  // January is defined in China Standard Time, irrespective of the visitor's time zone.
  const opening = Date.parse('2027-01-01T00:00:00+08:00');
  const closing = Date.parse('2027-02-01T00:00:00+08:00');
  const preview = new URLSearchParams(location.search).get('preview') === '2027';
  const issue = document.querySelector('.edline > span:first-child');
  const issueDefault = issue.innerHTML;
  let isJanuary, failed = false, timer;
  function selectIssue() {
    clearTimeout(timer);
    const now = Date.now();
    if (!preview && now < closing) {
      // Recheck even in a tab left open across midnight. Keep within setTimeout limits.
      const boundary = now < opening ? opening : closing;
      timer = setTimeout(selectIssue, Math.min(boundary - now, 86400000));
    }
    const festive = !failed && (preview || (now >= opening && now < closing));
    if (festive === isJanuary) return;
    isJanuary = festive;
    issue.innerHTML = festive ? '新年特刊　<i>2027</i>' : issueDefault;
    issue.style.color = festive ? 'var(--red)' : '';
    mast.setAttribute('aria-label', festive ? 'Method Imagination 2027 · 新年快乐' : 'Method Imagination');
    player.poster = festive ? 'journal/Dawn-2027.jpg' : 'journal/cover.jpg';
    const film = festive ? 'Dawn-2027' : 'Typeset';
    player.src = 'journal/' + film + (compact ? '-compact.mp4' : '.mp4');
    run();
  }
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
  player.onerror = () => {
    if (isJanuary) {
      failed = true;
      selectIssue();
      return;
    }
    player.hidden = true;
    toolbar.hidden = true;
  };
  reduced.onchange = () => {hold = reduced.matches; run()};
  const observer = new IntersectionObserver(([entry])=>{
    visible = entry.intersectionRatio > .1;
    run();
  },{threshold:[0,.1]});
  observer.observe(mast);
  selectIssue();
  window.addEventListener('pageshow', selectIssue);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) selectIssue();
    run();
  });
  new MutationObserver(run).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  new MutationObserver(run).observe(modal,{attributes:true,attributeFilter:['open']});
  update();
})();
