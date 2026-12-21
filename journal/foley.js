// Synthesized locally. A short paper brush on a page turn and a felt-key tap
// on selection. No continuous scroll loop or audio downloads.
(() => {
 const player=window.pressPlayback;
 if(!player)return;
 const dialog=document.querySelector('main + dialog')||document.querySelector('dialog');
 const band=document.querySelector('.reading-band');
 const folio=document.querySelector('.folio');
 const zoom=document.querySelector('.enlarge');
 let context,volume,paper,last=0;
 const makeSwitch=box=>{
  if(!box||box.querySelector('.sound-key'))return;
  const key=document.createElement('button');
  key.className='sound-key';
  key.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M2 11V13M7 7V17M12 3V21M17 8V16M22 11V13"/><path class="strike" d="M2 22L22 2"/></svg><span></span>';
  key.onclick=()=>player.set(!player.enabled);
  if(box===band)box.querySelector('nav').before(key);
  else if(box.classList.contains('reader-head'))box.querySelector('a[href="#contact"]').before(key);
  else box.prepend(key)
 };
 makeSwitch(band);makeSwitch(document.querySelector('.zoom-tools'));makeSwitch(folio.querySelector('.reader-head'));
 function sync(){
  const on=player.enabled;
  const label=on?'关闭声音':'开启声音';
  document.querySelectorAll('.sound-key').forEach(el=>{
   el.title=label;el.setAttribute('aria-label',label);el.setAttribute('aria-pressed',String(on));el.querySelector('span').textContent=on?'声音开':'声音关'
  });
  if(volume)volume.gain.setTargetAtTime(on?.72:0,context.currentTime,.006);
 }
 new MutationObserver(()=>{makeSwitch(folio.querySelector('.reader-head'));sync()}).observe(folio,{childList:true});
 document.addEventListener('edition-sound',sync);
 sync();
 function prepare(){
  if(!player.enabled||document.hidden||!(window.AudioContext||window.webkitAudioContext))return false;
  if(!context){
   context=new (window.AudioContext||window.webkitAudioContext)();
   volume=context.createGain();volume.gain.value=.72;volume.connect(context.destination);
   paper=context.createBuffer(1,Math.floor(context.sampleRate*.39),context.sampleRate);
   const a=paper.getChannelData(0);
   for(let i=0;i<a.length;i++)a[i]=(Math.random()-.5)*2;
  }
  if(context.state==='suspended')context.resume().catch(()=>{});
  return true;
 }
 const key=(time,hz,gain,decay)=>{
  const wave=context.createOscillator(),envelope=context.createGain();
  wave.frequency.value=hz;
  envelope.gain.setValueAtTime(.00001,time);
  envelope.gain.exponentialRampToValueAtTime(gain,time+.004);
  envelope.gain.exponentialRampToValueAtTime(.00001,time+decay);
  wave.connect(envelope);envelope.connect(volume);
  wave.start(time);wave.stop(time+decay+.01);
 };
 const sheet=(time,duration,level,dir)=>{
  const source=context.createBufferSource(),filter=context.createBiquadFilter(),amp=context.createGain(),end=time+duration;
  source.buffer=paper;
  filter.type='bandpass';filter.Q.value=.83;
  filter.frequency.setValueAtTime(dir>0?660:1890,time);
  filter.frequency.exponentialRampToValueAtTime(dir>0?2100:610,end);
  amp.gain.setValueAtTime(0,time);
  amp.gain.linearRampToValueAtTime(level,time+duration*.29);
  amp.gain.exponentialRampToValueAtTime(.0001,end);
  source.connect(filter);filter.connect(amp);
  if(context.createStereoPanner){
   const stereo=context.createStereoPanner();
   stereo.pan.setValueAtTime(.28*dir,time);stereo.pan.linearRampToValueAtTime(-.28*dir,end);
   amp.connect(stereo);stereo.connect(volume)
  }else amp.connect(volume);
  source.start(time);source.stop(end)
 };
 function play(kind){
  const now=performance.now();
  if(now-last<72||dialog.open||!prepare())return;
  last=now;
  const t=context.currentTime+.009;
  if(kind.startsWith('idea')){
   const hz=[246.94,293.66,329.63,369.99,493.88][Number(kind.slice(-1))];
   key(t,hz,.048,.44);key(t+.047,hz*1.5,.014,.52)
  }else if(kind==='leaf'||kind==='return'){
   const back=kind==='return';
   sheet(t,.33,.135,back?-1:1);key(t+.03,back?196:246.94,.060,.26);
   key(t+.125,back?293.66:369.99,.032,.36)
  }else if(kind==='flip'){
   sheet(t,.2,.11,1);key(t+.005,329.63,.047,.165);key(t+.02,659.25,.018,.1)
  }else if(kind==='line'){
   key(t,880,.019,.088);key(t,440,.024,.083)
  }else{
   key(t,493.88,.047,.148);key(t+.015,739.99,.018,.19);sheet(t,.061,.046,-1)
  }
 }
 document.addEventListener('paper-sound',e=>play(e.detail));
 document.addEventListener('click',e=>{
  const el=e.target.closest('a,button,summary,.cover');if(!el||el.disabled)return;
  if(el.matches('.type-audio,.sound-key')){if(player.enabled)play('select');return}
  if(el.closest('.manifest')&&el.matches('summary')){
   play('idea'+[...document.querySelectorAll('.manifest summary')].indexOf(el));return
  }
  if(el.matches('[data-dismiss],.reader-home,.exit-zoom'))play('return');
  else if(el.matches('.next-study,.character-link,.thread,.feature a,.related a,.plate,[href="#consult"],.chapters button'))play('leaf');
  else if(el.matches('[data-turn],[data-n],.scale-key'))play('flip');
  else if(el.matches('summary,.index-button,.switch-offer button,.qa-buttons button,nav a,.deckbottom a,[href="#top"]'))play('select')
 });
 document.addEventListener('input',e=>{
  if(e.target.matches('.answers input'))play('select')
 });
 let step=-1;
 document.addEventListener('input',e=>{
  if(!e.target.matches('.compare input'))return;
  const n=Math.round(e.target.value/25);
  if(step!==n){step=n;play('line')}
 });
 document.addEventListener('keydown',e=>{
  if(zoom.open&&['ArrowLeft','ArrowRight'].includes(e.key)&&!e.repeat)play('flip');
  if(e.key==='Escape'&&(zoom.open||folio.open))play('return')
 });
})();
