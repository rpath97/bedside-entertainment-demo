'use strict';
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const modal=$('#modal'), title=$('#modalTitle'), body=$('#modalBody'), toast=$('#toast');
let current='home', history=[], cleanup=()=>{}, clockTimer;

function showPanel(id,remember=true){
  closeModal();
  if(remember&&current!==id)history.push(current);
  current=id;
  $$('.panel').forEach(p=>p.classList.toggle('active-panel',p.id===id));
  $$('.nav-card').forEach(b=>b.classList.toggle('active',b.dataset.target===id));
  $('#backBtn').disabled=history.length===0;
}
function closeModal(){cleanup();cleanup=()=>{};clearInterval(clockTimer);if(modal.open)modal.close();}
function openModal(t,html){closeModal();title.textContent=t;body.innerHTML=html;modal.showModal();}
function note(text='This is a simulated portfolio interaction. No external system is connected.'){return '<p class="note">'+text+'</p>';}
function showToast(msg){toast.textContent=msg;toast.style.display='block';setTimeout(()=>toast.style.display='none',2600);}
function info(t,text){openModal(t,note('Example information page for this browser-only portfolio demo.')+'<p>'+text+'</p>');}

function mediaPreview(label){
  openModal(label,note('Local animation only — no live broadcast or external media stream.')+'<div class="options" id="channels"></div><div class="demo-screen"><canvas id="canvas" width="800" height="450"></canvas></div><button id="pause">Pause</button>');
  const names=['Nature','Horizons','Night Sky']; let choice=0,paused=false,frame=0,time=0;
  const canvas=$('#canvas'),ctx=canvas.getContext('2d');
  const buttons=names.map((n,i)=>{const b=document.createElement('button');b.textContent=n;b.setAttribute('aria-pressed',String(i===0));b.onclick=()=>{choice=i;buttons.forEach((x,j)=>x.setAttribute('aria-pressed',String(j===i)));};$('#channels').append(b);return b;});
  function draw(){
    if(!paused)time+=.008;
    const palettes=[['#18385d','#7fb7c5','#315b72'],['#295c84','#c7dce5','#5a86a0'],['#101831','#565b9b','#26315c']];
    const p=palettes[choice],g=ctx.createLinearGradient(0,0,0,450);g.addColorStop(0,p[0]);g.addColorStop(1,p[1]);ctx.fillStyle=g;ctx.fillRect(0,0,800,450);
    ctx.fillStyle=choice===2?'#e6eafa':'#f7dda2';ctx.beginPath();ctx.arc(600,110,42,0,Math.PI*2);ctx.fill();
    for(let l=0;l<4;l++){ctx.globalAlpha=.3+l*.16;ctx.fillStyle=p[2];ctx.beginPath();ctx.moveTo(0,450);for(let x=0;x<=800;x+=6)ctx.lineTo(x,240+l*43+Math.sin(x/100+time+l)*27);ctx.lineTo(800,450);ctx.fill();}
    ctx.globalAlpha=1;frame=requestAnimationFrame(draw);
  }
  draw();$('#pause').onclick=()=>{paused=!paused;$('#pause').textContent=paused?'Play':'Pause';};cleanup=()=>cancelAnimationFrame(frame);
}
function radio(){
  openModal('Radio',note('Browser-generated tones only — no live radio streams.')+'<div class="options"><button data-tone="220" aria-pressed="true">Calm</button><button data-tone="294">Focus</button><button data-tone="349">Evening</button></div><div class="demo-screen"><div><h3 id="toneName">Calm</h3><p>LOCAL AUDIO PREVIEW</p><button id="toneBtn">Play</button></div></div>');
  let audio,osc,gain,freq=220,playing=false;
  $('#toneBtn').onclick=async()=>{try{if(!audio){const A=window.AudioContext||window.webkitAudioContext;audio=new A();osc=audio.createOscillator();gain=audio.createGain();gain.gain.value=.035;osc.connect(gain).connect(audio.destination);osc.start();}if(playing){await audio.suspend();playing=false;$('#toneBtn').textContent='Play';}else{osc.frequency.setTargetAtTime(freq,audio.currentTime,.08);await audio.resume();playing=true;$('#toneBtn').textContent='Pause';}}catch{showToast('Audio preview is not available in this browser.');}};
  $$('[data-tone]').forEach(b=>b.onclick=()=>{freq=Number(b.dataset.tone);$('#toneName').textContent=b.textContent;$$('[data-tone]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));if(osc)osc.frequency.setTargetAtTime(freq,audio.currentTime,.08);});
  cleanup=()=>{if(audio)audio.close().catch(()=>{});};
}
function casting(){openModal('Casting',note()+'<p>Simulate pairing a personal device to a bedside screen.</p><div class="demo-screen"><div><p>DEMO SCREEN</p><h3 style="font-size:42px;letter-spacing:8px">482 716</h3><span id="castState">Ready to pair</span></div></div><button id="pairBtn">Simulate pairing</button>');$('#pairBtn').onclick=()=>{$('#castState').textContent='Demo device connected';$('#pairBtn').textContent='Disconnect';};}
function checklist(){openModal('Discharge Checklist',note('Sample checklist only; this is not medical guidance.')+'<div class="checklist"><label><input type="checkbox"> Review sample summary</label><label><input type="checkbox"> View example follow-up details</label><label><input type="checkbox"> Confirm sample transport plan</label></div><p id="progress">0 of 3 demo steps completed</p>');body.querySelectorAll('input').forEach(x=>x.onchange=()=>{$('#progress').textContent=body.querySelectorAll('input:checked').length+' of 3 demo steps completed';});}
function survey(label='Experience Survey'){openModal(label,note('Practice form only. No information is sent or saved.')+'<form class="survey"><label>How easy was the demo to navigate?<select required><option value="">Choose</option><option>Very easy</option><option>Easy</option><option>Could be easier</option></select></label><label>Which section did you explore?<select required><option value="">Choose</option><option>Entertainment</option><option>Information</option><option>My Care</option><option>Clinical Services</option></select></label><button type="submit">Submit sample response</button></form>');$('.survey').onsubmit=e=>{e.preventDefault();body.innerHTML='<p class="note"><strong>Sample response completed.</strong><br>Nothing was sent or saved.</p>';};}
function sharing(){openModal('Screen Sharing',note('Input switching is simulated; a normal browser cannot control bedside hardware.')+'<div class="demo-screen"><div><h3 id="shareState">HDMI 1 · Standby</h3><p>SIMULATED DEVICE WORKFLOW</p></div></div><button id="shareBtn">Connect demo device</button>');let c=false;$('#shareBtn').onclick=()=>{c=!c;$('#shareState').textContent=c?'HDMI 1 · Demo screen sharing':'HDMI 1 · Standby';$('#shareBtn').textContent=c?'Disconnect':'Connect demo device';};}
function bigClock(){openModal('Melbourne Time','<div id="bigClock" class="big-clock"></div><p style="text-align:center">Australia / Melbourne</p>');const tick=()=>$('#bigClock').textContent=new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Melbourne',hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(new Date());tick();clockTimer=setInterval(tick,1000);}
function about(){openModal('About this project','<p><strong>Bedside Entertainment System</strong> is a generic browser portfolio demo built by <strong>Ryan Pathirana</strong>.</p><p>It demonstrates responsive UI, JavaScript interactions, Canvas animation, Web Audio, simulated device workflows and keyboard-friendly navigation.</p>'+note('No commercial source code, hospital API, patient system, live broadcast, production device control or persistent data is used.'));}

const actions={tv:()=>mediaPreview('Television'),movies:()=>mediaPreview('Movies'),radio,casting,checklist,survey,carerSurvey:()=>survey('Carer Survey'),sharing,time:bigClock,welcome:()=>info('Welcome','A bedside interface can bring useful information and entertainment into one accessible experience.'),visiting:()=>info('Visiting Information','This sample panel demonstrates how visitor guidance could be presented without publishing real hospital information.'),rights:()=>info('Patient Information','This example shows a document-style information view. No clinical or patient records are present.'),support:()=>info('Support','This sample view demonstrates how a patient-support information page could be presented.'),careInfo:()=>info('Care Information','This is generic example content for demonstrating the interface structure.'),clinicalInfo:()=>info('Clinical Information','This panel demonstrates a generic service-information view with no live clinical integration.'),device:()=>info('Device Status','Demo bedside device: online · screen available · no production connection.')};

$$('.nav-card').forEach(b=>b.onclick=()=>showPanel(b.dataset.target));
$$('[data-open-section]').forEach(b=>b.onclick=()=>showPanel(b.dataset.openSection));
$$('[data-action]').forEach(b=>b.onclick=()=>actions[b.dataset.action]?.());
$('#backBtn').onclick=()=>{if(history.length)showPanel(history.pop(),false);};
$('#homeBtn').onclick=()=>{history=[];showPanel('home',false);};
$('#aboutBtn').onclick=about;$('#closeBtn').onclick=closeModal;
modal.addEventListener('cancel',e=>{e.preventDefault();closeModal();});
function updateClock(){$('#clock').textContent=new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Melbourne',weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(new Date());}
updateClock();setInterval(updateClock,30000);showPanel('home',false);
