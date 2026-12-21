(() => {
  const mast = document.querySelector('.mast');
  const player = document.createElement('video');
  player.className = 'type-film';
  player.loop = true;
  player.playsInline = true;
  player.setAttribute('webkit-playsinline','');
  player.defaultMuted = player.muted = true;
  player.preload = 'auto';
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
    player.poster = compact
      ? (festive ? 'images/reader/Dawn-2027.webp' : 'images/reader/cover.webp')
      : (festive ? 'journal/Dawn-2027.jpg' : 'journal/cover.jpg');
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
  const mobile = matchMedia('(max-width:760px), (pointer:coarse)');
  let hold = reduced.matches, wantsAudio = true, visible = false, ticket = 0;
  let pendingSound = false, blocked = false;
  // Keep explicit settings for the trip to the standalone feature and back.
  const stateKey = 'press-return';
  try {
    const saved = JSON.parse(sessionStorage.getItem(stateKey));
    if (saved && (document.referrer.startsWith(new URL('wangshuli/',location.href).href) ||
        performance.getEntriesByType('navigation')[0]?.type === 'back_forward')) {
      hold = hold || saved.hold;
      wantsAudio = sound = !saved.muted;
      modal.querySelector('video').muted = !wantsAudio;
    }
    sessionStorage.removeItem(stateKey);
  } catch {}
  document.addEventListener('click', event => {
    if (!event.target.closest('a[href*="wangshuli/"]') || event.metaKey || event.ctrlKey || event.shiftKey) return;
    try {sessionStorage.setItem(stateKey,JSON.stringify({hold,muted:!wantsAudio && !pendingSound}))} catch {}
  });
  const eligible = () => visible && !document.hidden && !modal.open &&
    !document.documentElement.classList.contains('reading') && !hold && !player.hidden;
  function update() {
    const action = player.paused ? '播放刊头' : '暂停刊头';
    playBtn.setAttribute('aria-label', action);
    playBtn.title = action;
    toolbar.classList.toggle('running', !player.paused);
    toolbar.classList.toggle('audible', !player.muted && !player.paused);
    const caption = wantsAudio ? '关闭声音' : '开启声音';
    toolbar.classList.toggle('pending',pendingSound);
    audioBtn.querySelector('span').textContent = pendingSound && mobile.matches ?
      (blocked ? '点按播放' : '点按有声') : caption;
    audioBtn.setAttribute('aria-label',caption);
    audioBtn.title = caption;
  }
  function setSound(on, pending=false) {
    pendingSound = pending;
    wantsAudio = sound = Boolean(on);
    player.muted = !wantsAudio;
    modal.querySelector('video').muted = !wantsAudio;
    update();
    document.dispatchEvent(new Event('edition-sound'));
  }
  async function run() {
    const seq = ++ticket;
    if (!eligible()) {
      player.autoplay = false;
      player.pause();
      update();
      return;
    }
    player.muted = !wantsAudio;
    player.autoplay = true;
    try {
      await player.play();
    } catch (error) {
      if (seq !== ticket || !eligible() || player.error) return;
      // A browser restriction is temporary. A visitor's own mute choice is not.
      if (!player.muted) {
        setSound(false, true);
        try { await player.play(); } catch { /* Offer playback on a tap below. */ }
      }
    }
    if (seq !== ticket) return;
    blocked = player.paused;
    update();
  }
  function startWithSound() {
    hold = false;
    setSound(true);
    run();
  }
  function toggle() {
    if (player.paused && pendingSound) return startWithSound();
    hold = !player.paused;
    run();
  }
  window.pressPlayback = {
    get enabled(){return wantsAudio},
    set(on) { setSound(on); }
  };
  audioBtn.onclick = () => wantsAudio ? setSound(false) : startWithSound();
  modal.querySelector('.audio').addEventListener('click',()=>window.pressPlayback.set(!modal.querySelector('video').muted));
  playBtn.onclick = toggle;
  player.onclick = () => {
    if (mobile.matches && pendingSound) startWithSound();
    else toggle();
  };
  // Keep play() inside the trusted tap. A scroll or a programmatic page turn
  // must not start sound, nor should a tap undo a manual pause or mute.
  document.querySelector('.edit-top').addEventListener('click',event=>{
    if (!event.isTrusted || !mobile.matches || !eligible() || !pendingSound) return;
    if (event.target.closest('.type-tools,.mast,a,button:not([data-turn])')) return;
    startWithSound();
  },true);
  player.onplaying = () => { blocked=false; update(); };
  player.onvolumechange = player.onpause = update;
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
  function inView() {
    const rect=mast.getBoundingClientRect();
    return rect.height>0 && Math.min(innerHeight,rect.bottom)-Math.max(0,rect.top)>rect.height*.1;
  }
  const observer = new IntersectionObserver(([entry])=>{
    visible = entry.intersectionRatio > .1;
    run();
  },{threshold:[0,.1]});
  visible=inView();
  observer.observe(mast);
  selectIssue();
  window.addEventListener('pageshow', () => {
    visible=inView();
    selectIssue();
    if (player.paused && eligible()) run();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) selectIssue();
    run();
  });
  new MutationObserver(run).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  new MutationObserver(run).observe(modal,{attributes:true,attributeFilter:['open']});
  update();
})();
