// WN08 routines. Only commit the working copy on the final checkmark.
const planColors=[['Off','transparent'],['White','#fff'],['Red','#ff3b30'],['Orange','#ff9500'],['Yellow','#fc0'],['Green','#34c759'],['Cyan','#00c7be'],['Blue','#007aff'],['Indigo','#5856d6'],['Purple','#ca6bff'],['Pink','#dc4087']];
function planColor(name){
  return planColors.find(([n])=>name===n)?.[1]||colorValue(name);
}
function lightControls(){
  const custom=draft.color.startsWith('#');
  const single=lightTab==='Single Color';
  const swatches=(single?planColors:gradients).map(([name,color])=>{
    const selected=name===draft.color;
    return `<div class="lamp-cell">${button(name,'color','',name==='Off'?'lamp off':'lamp',`data-value="${name}" aria-pressed="${selected}" style="--color:${color}"`)}${single?'':'<small>'+name+'</small>'}</div>`;
  }).join('');
  const add=button('Custom color','openCustom','<span>＋</span>','lamp custom',`aria-pressed="${custom}" style="--color:${custom?planColor(draft.color):'transparent'}"`);
  return `<div class="plan-light">${segment(['Single Color','Colorful'],lightTab,'lightTab')}
  <div class="lamps">${swatches}${single?add:''}</div>${slider('Brightness','draft.brightness',draft.brightness,'sun')}</div>`;
}
const dayNames=['Mon','Tue','Wed','Thur','Fri','Sat','Sun'];
function repeatText(repeat){
  return repeat==='Daily'?'Everyday':repeat.split(', ').map(day=>dayNames[days.indexOf(day)]||day).join(', ');
}
function repeatPanel(){
  const rows=days.map((day,i)=>{
    const selected=repeatDraft.includes(day);
    return button(day,'day',dayNames[i]+(selected?icon('check'):''),'repeat-line',`aria-pressed="${selected}" data-value="${day}"`);
  }).join('');
  return sheet('Repeat',`<div class="repeat-days">${rows}</div>`,'plan-picker repeat-picker').replace('data-action="popLayer"','data-action="applyRepeat"');
}
const two=n=>String(n).padStart(2,'0');
function startText(time){
  const [h,m]=time.split(':').map(Number);
  return `${h%12||12}:${two(m)} ${h<12?'AM':'PM'}`;
}
function clockValue(axis,time=startDraft){
  const [hour,min]=time.split(':').map(Number);
  return axis==='hour'?hour%12:axis==='minute'?min:Math.floor(hour/12);
}
const clockCounts={hour:12,minute:60,period:2};
function clockLabel(axis,v){
  if(axis==='period')return ['AM','PM'][v]||'';
  const n=(v+clockCounts[axis])%clockCounts[axis];
  return two(axis==='hour'&&!n?12:n);
}
function clockColumn(axis,time=startDraft,compact=false){
  const value=clockValue(axis,time);
  const items=(compact?[-1,0,1]:[-2,-1,0,1,2]).map(offset=>`<span data-offset="${offset}">${clockLabel(axis,value+offset)}</span>`).join('');
  return `<div class="clock-axis" role="spinbutton" aria-label="${axis}" tabindex="0" data-axis="${axis}" aria-valuemin="0" aria-valuemax="${clockCounts[axis]-1}" aria-valuenow="${value}" aria-valuetext="${clockLabel(axis,value)}">${items}</div>`;
}
function startPanel(){
  return sheet('Start Time',`<div class="clock-face">${clockColumn('hour')}<b>:</b>${clockColumn('minute')}${clockColumn('period')}</div><div class="picked-time" aria-live="polite">${startText(startDraft)} selected</div>`,'plan-picker start-picker').replace('data-action="popLayer"','data-action="applyStart"');
}
function turnClock(col,delta){
  const axis=col.dataset.axis;
  const count=clockCounts[axis];
  const key=col.closest('[data-clock]')?.dataset.clock;
  const value=a=>clockValue(a,key?ageTimes[key]:startDraft);
  const next=value(axis)+delta;
  const n=axis==='period'?Math.min(1,Math.max(0,next)):((next%count)+count)%count;
  const h=(axis==='hour'?n:value('hour'))+12*(axis==='period'?n:value('period'));
  const time=two(h)+':'+two(axis==='minute'?n:value('minute'));
  if(key)ageTimes[key]=time;
  else startDraft=time;
  col.setAttribute('aria-valuenow',n);
  col.setAttribute('aria-valuetext',clockLabel(axis,n));
  for(const item of col.children)item.textContent=clockLabel(axis,n+Number(item.dataset.offset));
  if(!key)layers.querySelector('.picked-time').textContent=startText(startDraft)+' selected';
}
let clockDrag;
phone.addEventListener('pointerdown',e=>{
  const col=e.target.closest('.clock-axis');
  if(!col)return;
  col.setPointerCapture(e.pointerId);
  clockDrag={col,y:e.clientY,offset:Number(e.target.dataset.offset||0),moved:0};
});
phone.addEventListener('pointermove',e=>{
  if(!clockDrag)return;
  const d=clockDrag;
  const steps=Math.round((d.y-e.clientY)*d.col.children.length/d.col.getBoundingClientRect().height);
  if(steps!==d.moved){turnClock(d.col,steps-d.moved);d.moved=steps;d.offset=0}
});
phone.addEventListener('pointerup',()=>{
  if(clockDrag?.offset)turnClock(clockDrag.col,clockDrag.offset);
  clockDrag=null;
});
phone.addEventListener('pointercancel',()=>clockDrag=null);
phone.addEventListener('keydown',e=>{
  if(!e.target.matches('.clock-axis'))return;
  if(e.key==='Enter' && page!=='ageQuestions')return handlers.applyStart();
  if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();turnClock(e.target,e.key==='ArrowDown'?1:-1)}
});
let lastTurn=0;
phone.addEventListener('wheel',e=>{
  const col=e.target.closest('.clock-axis');
  if(!col)return;
  e.preventDefault();
  if(performance.now()-lastTurn<75)return;
  lastTurn=performance.now();
  turnClock(col,Math.sign(e.deltaY));
},{passive:false});

const slots = {
  wake:{group:'Wake Up', glyph:'sun', start:'07:00', min:'05:00',max:'09:59',hint:'Start with birdsong, then turn on a gentle yellow light.',
    steps:[['Gentle Wake Up','Birds',30,20],['Time to Get Up','',60,0,'Yellow']]},
  bed:{group:'Bedtime',glyph:'moon',start:'20:00',min:'18:00',max:'04:59',hint:'Wind down with soft rain, followed by white noise.',
    steps:[['Wind Down','Drizzle',15,25],['Night Sleep','White Noise 1',45,20]]},
  nap:{group:'Nap Time',glyph:'bed',start:'13:00',min:'10:00',max:'17:59',hint:'Play a soothing sound that stops after a set time.',
    steps:[['Nap Time','Stream',50,20]]}
};
let routine, stepIndex, ageTimes, ageBase;
function makeStep(key,index){
  const [name,sound,duration,volume,color='Off']=slots[key].steps[Math.min(index,slots[key].steps.length-1)];
  return {name,sound,duration,volume,color,brightness:50,fadeEnabled:false,fadeEffect:key==='bed'?'Fade Out':'Fade In',fadeDuration:15};
}
function newRoutine(key){
  const slot=slots[key];
  return {key,group:slot.group,name:slot.group,start:slot.start,repeat:'Daily',enabled:true,steps:slot.steps.map((_,i)=>makeStep(key,i))};
}
function validStart(key,time){
  const {min,max}=slots[key];
  return time && (min<max ? time>=min && time<=max : time>=min || time<=max);
}
function beginRoutine(key,existing){
  rememberPanelScroll();
  routine=existing ? {...existing,key,steps:existing.steps?.map(s=>({...s})) || [{...makeStep(key,0),...existing}]} : newRoutine(key);
  if(key==='nap') openStep(0);
  else showSequence();
}
function showSequence(){
  draft=routine;
  nav('sequence');
}
function openStep(index){
  stepIndex=index;
  draft={...(routine.steps[index] || makeStep(routine.key,index))};
  if(editingPlanKey||routine.key==='nap') Object.assign(draft,{start:routine.start,repeat:routine.repeat});
  draftKind='step';
  lightTab=gradients.some(([n])=>n===draft.color)?'Colorful':'Single Color';
  nav('step');
}
function routineBack(){
  stopPreview();
  if(page==='agePreview'||page==='ageGenerating'){
    clearTimeout(generationTimer);
    return layer('exitSchedule');
  }
  if(page==='ageProfiles')return nav('ageBabies');
  if(page==='ageBabies')return nav('home');
  if(page==='ageQuestions')return nav(needsProgramSetup()?'ageBabies':'types');
  if(editingPlanKey){
    editingPlanKey=null;
    draft=null;
    return nav('agePreview');
  }
  if(page==='step' && routine.key!=='nap')return showSequence();
  if(page!=='types' && !routine.id)return nav('types');
  draft=null;
  nav('home');
}
function routineRecord(item){
  const active=item.steps.filter(s=>!s.disabled);
  const first=active[0];
  const duration=active.some(s=>s.duration<0)?-1:active.reduce((n,s)=>n+s.duration,0);
  return {...item,id:item.id||'program-'+Date.now()+'-'+item.key,duration,
    sound:first.sound,color:first.color,volume:first.volume,brightness:first.brightness};
}
function commitRoutine(item){
  const record=routineRecord(item);
  const index=state.programs.findIndex(p=>p.id===record.id);
  if(index<0)state.programs.push(record);
  else state.programs[index]=record;
  return record.id;
}
function finishRoutine(id){
  stopPreview();
  state.plan=true;
  persist();
  draft=null;
  nav('home');
  const card=[...screen.querySelectorAll('.program-details')].find(b=>b.dataset.value===id);
  card?.scrollIntoView({block:'nearest'});
}
function saveRoutine(){
  if(page==='step'){
    if(!draft.sound && draft.color==='Off')return toast('Turn on sound or light');
    if(!draft.duration)return toast('Set a duration');
    stopPreview();
    if(editingPlanKey){
      const item=pendingPlan.find(p=>p.key===editingPlanKey);
      Object.assign(item,{start:draft.start,repeat:draft.repeat,steps:[{...draft}]});
      editingPlanKey=null;
      draft=null;
      return nav('agePreview');
    }
    routine.steps[stepIndex]={...draft};
    if(routine.key!=='nap')return showSequence();
    Object.assign(routine,{start:draft.start,repeat:draft.repeat});
  }
  const active=routine.steps.filter(s=>!s.disabled);
  if(!active.length)return toast('Enable at least one step');
  if(active.slice(0,-1).some(s=>s.duration<0))return toast('Only the last step can run without a limit');
  finishRoutine(commitRoutine(routine));
}
const primaryAction=(label,action)=>button(label,action,label,'plan-primary');
function routineTypes(){
  const cards=['wake','bed','nap'].map(key=>[key,slots[key]]).map(([key,s])=>button(s.group,'chooseType',
    `<i>${icon(s.glyph)}</i><span><strong>${s.group}</strong><small>${s.hint}</small></span><b>＋</b>`,'plan-type',`data-value="${key}"`)).join('');
  return appbar('Add Program','routineBack')+`<div class="scroll routines">${cards}<hr>
    <section class="plan-auto">${icon('calendar')}<strong>Sleep Plan for Ages 6–14 Months</strong>
    <small>Set a wake-up time and bedtime to create a daily routine with a nap.</small>
    ${primaryAction(state.programs.some(p=>p.ageKey)?'Adjust Plan':'Add Plan','ageStart')}</section></div>`;
}
function scheduleRows(){
  return section('Schedule')+`<div class="settings-group">${row('Start Time','openStart','timer',startText(draft.start))}${row('Repeat','openRepeat','repeat',repeatText(draft.repeat))}</div>`;
}
function routineHeader(title){
  return appbar(title,'routineBack',round('Save','saveRoutine','check'));
}
function deleteAction(){
  return routine.id && !editingPlanKey ? button('Delete Program','deleteProgram','Delete Program','plan-delete'):'';
}
function sequenceView(){
  const cards=programCards(routine,true);
  return routineHeader(routine.id?'Edit Program':'Create Program')+`<div class="scroll routines">
    <p>Sound and light play in the order shown below.</p>${scheduleRows()}${section(routine.group)}
    ${cards}${button('Add Step','openStep','＋ &nbsp; Add Step','add-step',`data-value="${routine.steps.length}"`)}${deleteAction()}</div>`;
}
const fadeDurations = [15,30,45,60];
function fadeChoices(label,field,options) {
  return `<fieldset><legend>${label}</legend><div class="editor-fade-choices">
    ${options.map(([value,text])=>`<label class="editor-fade-choice">
      <input type="radio" name="${field}" data-field="draft.${field}" value="${value}"${value===draft[field]?' checked':''}>
      <span>${text}</span>
    </label>`).join('')}
  </div></fieldset>`;
}
function fadeSettings() {
  const sound=Boolean(draft.sound);
  const light=draft.color!=='Off';
  const available=sound||light;
  const enabled=available && draft.fadeEnabled;
  const label='Sound or Light Fade';
  const badge=sequenceEditor() ? `<span class="step-setting-icon">${icon(enabled?'waves':'wavesOff')}</span>` : '';
  const control=button(label,'toggleFade','','switch',`role="switch" aria-checked="${enabled}" ${available?'':'disabled aria-describedby="fade-hint"'}`);
  return `<section class="editor-fade"${enabled?'':' data-off'}>
    <header class="editor-fade-header"><h2>${badge}<span>${label}</span></h2>${control}</header>
    ${available?'':'<p id="fade-hint">Turn on sound or light first.</p>'}
    ${enabled ? `<div class="editor-fade-options">
      ${fadeChoices('Effect','fadeEffect',[['Fade In','Fade In'],['Fade Out','Fade Out']])}
      ${fadeChoices('Fade Duration','fadeDuration',fadeDurations.map(minutes=>[minutes,`${minutes} min`]))}
    </div>` : ''}
  </section>`;
}

function sequenceEditor(){return page==='step' && !editingPlanKey && routine.key!=='nap'}
function syncPreview(){
  if(!previewBefore)return;
  Object.assign(state,{track:draft.sound,playing:!!draft.sound,volume:draft.volume});
  updateAudio();
}
phone.addEventListener('change',event=>{
  if(page!=='step')return;
  const input=event.target;
  if(input.name==='fadeEffect')draft.fadeEffect=input.value;
  if(input.name==='fadeDuration')draft.fadeDuration=Number(input.value);
});
function stepView(){
  const nap=!sequenceEditor(), sound=!!draft.sound, light=draft.color!=='Off';
  const title=nap?routine.group:(routine.steps[stepIndex]?'Edit Step':'Add Step');
  const sounds=`<div class="sound-grid">${quickSounds.map(name=>button(name,'draftSound',`<span class="round">${icon(soundIcons[name]||'sound')}</span><span>${escapeText(name)}</span>`,'sound-tile '+(draft.sound===name?'selected':''),`data-value="${escapeText(name)}"`)).join('')}${button('See All','editorSounds',`<span class="round">${icon('dots')}</span><span>See All</span>`,'sound-tile '+(sound&&!quickSounds.includes(draft.sound)?'selected':''))}</div>
    ${sound&&!quickSounds.includes(draft.sound)?section(escapeText(draft.sound)):''}${slider('Scene volume','draft.volume',draft.volume,'volume')}`;
  const duration=row('Duration','duration','hourglass',durationText(draft.duration));
  const media=(label,active,action,glyph,body)=>`<section class="editor-media"${active?'':' data-off'}><header class="editor-media-header"><h2><span class="step-setting-icon">${icon(glyph)}</span><span>${label}</span></h2>${settingSwitch(label,active,action)}</header>${active?`<div class="editor-media-body">${body}</div>`:''}</section>`;
  return appbar(title,'routineBack',round(previewBefore?'Stop preview':'Preview','preview',previewBefore?'pause':'play')+round('Save','saveRoutine','check'))+
    `<div class="scroll editor ${nap?'':'editor-step'}">
    ${nap?`${section('Schedule')}<div class="settings-group">${row('Start Time','openStart','timer',startText(draft.start))}${row('Repeat','openRepeat','repeat',repeatText(draft.repeat))}${duration}</div>${fadeSettings()}`:`<div class="step-timing">${duration}${fadeSettings()}</div>`}
    ${media('Sounds',sound,'toggleSound',sound?'volume':'mute',sounds)}
    ${media('Light',light,'toggleLight','sun',lightControls())}${nap?deleteAction():''}</div>`;
}
function closeOptions(focus=false){
  const trigger=screen.querySelector('.step-options[aria-expanded=true]');
  screen.querySelector('.step-menu')?.remove();
  trigger?.setAttribute('aria-expanded','false');
  if(focus)trigger?.focus({preventScroll:true});
}
document.addEventListener('click',event=>{
  if(!event.target.closest('.step-menu,.step-options'))closeOptions();
},true);
function stepOptions({value},trigger){
  const wasOpen=trigger.getAttribute('aria-expanded')==='true';
  closeOptions();
  if(wasOpen)return;
  stepIndex=Number(value);
  const off=routine.steps[stepIndex].disabled;
  trigger.setAttribute('aria-expanded','true');
  const command=(label,action,glyph)=>button(label,action,label+icon(glyph),'step-command');
  trigger.insertAdjacentHTML('afterend',`<div class="step-menu" role="group" aria-label="Step options">
    ${command('Edit','menuEdit','pencil')}${command(off?'Enable':'Disable','menuToggle',off?'eye':'eyeOff')}${command('Delete','menuRemove','trashBin')}</div>`);
  const menu=trigger.nextElementSibling;
  menu.scrollIntoView({block:'nearest'});
  menu.firstElementChild.focus({preventScroll:true});
}
let currentBaby, pendingPlan, editingPlanKey, generationTimer;
const profiles=()=>state.planBabies??['Olivia','Mia','Henry'];
const planAction=(label,action)=>button(label,action,label,'schedule-action');
// Earlier versions only stored the baby on generated programs.
const knownBaby=i=>Number.isInteger(i) && !!profiles()[i];
if(!knownBaby(state.planBabyIndex)){
  state.planBabyIndex=state.programs.find(p=>p.ageKey && knownBaby(p.babyIndex))?.babyIndex;
  // Discard only the untouched sample list from the previous demo.
  if(state.planBabyIndex==null && JSON.stringify(state.programs)===JSON.stringify(seedPrograms)){
    state.programs=[];
    state.plan=false;
  }
  if(state.planBabyIndex!=null)persist();
}
function programBabyHeading(){
  const name=profiles()[state.planBabyIndex];
  const arrows='<svg viewBox="0 0 16 20" aria-hidden="true"><path d="M3 7l5-5 5 5M3 13l5 5 5-5"/></svg>';
  return `<div class="panel-heading baby-heading">
    ${button('Switch baby, '+name,'switchBaby','<span>'+escapeText(name)+'</span>'+arrows,'baby-name')}
    ${button('Collapse Program','collapse',icon('down'),'baby-collapse')}
  </div>`;
}
function selectProgramBaby({value}){
  const next=Number(value), previous=state.planBabyIndex;
  if(!knownBaby(next))return;
  if(needsProgramSetup())return startSchedule(next);
  // Keep the existing list active on first association, and park it on switches.
  if(previous!=null && previous!==next){
    const lists=state.inactivePrograms??={};
    lists[previous]=state.programs;
    state.programs=lists[next]??[];
    delete lists[next];
    scrollPositions.program=0;
  }
  state.planBabyIndex=next;
  persist();
  nav(previous==null?'types':'home');
}

function scheduleShell(body,action='',left=round('Close','routineBack','close'),right=''){
  return `<div class="schedule-sheet"><header>${left}${right}</header>
    <div class="scroll schedule-content">${body}</div>${action}</div>`;
}
function babiesView(){
  const edit=page==='ageProfiles';
  const pencil=round('Edit profiles','editProfiles','pencil');
  const list=profiles().map((name,i)=>button(name,edit?'profileForm':'pickBaby',
    `<span class="baby-avatar" aria-hidden="true">${i<3?'':escapeText([...name][0])}</span><span>${escapeText(name)}</span>${edit?icon('next'):i===state.planBabyIndex?icon('check'):''}`,
    'baby-row',`data-value="${i}"`)).join('');
  return scheduleShell(`<p>${edit?"Edit baby's profile":'Select a baby to create a sleep schedule.'}</p>${list}`,
    edit?'':planAction('＋  Add Baby','profileForm'),edit?'':undefined,edit?round('Close','routineBack','close'):pencil);
}
function ageView(){
  const clocks=['wake','bed'].map(key=>{
    const title=key==='wake'?'Wake-up Time':'Bedtime';
    const column=axis=>clockColumn(axis,ageTimes[key],true);
    return `<section class="plan-clock" role="group" aria-label="${title}" data-clock="${key}">
      <p>${title}</p><div class="clock-face">${column('hour')}<b>:</b>${column('minute')}${column('period')}</div></section>`;
  }).join('');
  return scheduleShell(clocks,planAction('Continue','ageNext'),round('Back','routineBack','back'));
}
function generatingView(){
  return scheduleShell('<div class="generating" role="status"><i></i>Generating a program tailored for your baby...<br>This may take a moment.</div>');
}
function reviewPlan(){
  const cards=pendingPlan.map(item=>`<section class="program-group"><h3>${icon(slots[item.key].glyph)}${item.group}</h3>${programCards(item)}</section>`).join('');
  return scheduleShell(`<h2>${escapeText(profiles()[currentBaby])}’s Schedule</h2><p>Tap a card to edit</p>${cards}`,planAction('Apply','applyPlan'));
}
const routineViews={types:routineTypes,sequence:sequenceView,step:stepView,ageBabies:babiesView,ageProfiles:babiesView,ageQuestions:ageView,ageGenerating:generatingView,agePreview:reviewPlan};
function startSchedule(index){
  currentBaby=index;
  ageBase={wake:'07:30',nap:'13:00',bed:'20:00'};
  for(const p of state.programs)if(p.ageKey && (p.babyIndex??0)===currentBaby)ageBase[p.ageKey]=p.start;
  ageTimes={...ageBase};
  nav('ageQuestions');
}
function ageNext(){
  for(const key of ['wake','bed']){
    if(!validStart(key,ageTimes[key]))return toast(slots[key].group+': '+slots[key].min+' – '+slots[key].max);
  }
  const minutes=t=>Number(t.slice(0,2))*60+Number(t.slice(3));
  const night=t=>minutes(t)+(t<'05:00'?1440:0);
  const change=minutes(ageTimes.wake)-minutes(ageBase.wake)+night(ageTimes.bed)-night(ageBase.bed);
  const n=Math.min(1079,Math.max(600,minutes(ageBase.nap)+15*Math.round(change/30)));
  ageTimes.nap=[Math.floor(n/60),n%60].map(v=>String(v).padStart(2,'0')).join(':');
  pendingPlan=['wake','nap','bed'].map(key=>{
    const item=newRoutine(key);
    item.steps=item.steps.slice(0,1);
    if(key==='nap')Object.assign(item.steps[0],{sound:'White Noise 1',duration:60});
    if(key==='bed')item.steps[0].duration=30;
    return {...item,id:key,start:ageTimes[key],ageKey:key,babyIndex:currentBaby};
  });
  nav('ageGenerating');
  waitForSchedule();
}
function waitForSchedule(){
  clearTimeout(generationTimer);
  generationTimer=setTimeout(()=>{
    if(page==='ageGenerating'&&!layerStack.length)nav('agePreview');
  },1450);
}
function saveSleepPlan(){
  state.programs=pendingPlan.map(item=>routineRecord({...item,id:null}));
  state.planBabyIndex=currentBaby;
  pendingPlan=null;
  finishRoutine(state.programs[0].id);
}
function programCards(program,editing=false){
  const [h,m]=program.start.split(':').map(Number);
  let elapsed=h*60+m;
  return (program.steps||[program]).map((s,index)=>{
    const enabled=program.enabled&&!s.disabled;
    const clock=Number.isFinite(elapsed)?[Math.floor(elapsed/60)%24,elapsed%60].map(v=>String(v).padStart(2,'0')).join(':'):'—';
    const time=clock==='—'?clock:`${String(Math.floor(elapsed/60)%12||12).padStart(2,'0')}:${clock.slice(3)} ${elapsed%1440<720?'AM':'PM'}`;
    if(enabled||!program.enabled)elapsed+=s.duration<0?Infinity:s.duration;
    const media=s.sound||s.color+' light';
    const repeat=program.repeat.split(', ').map(day=>days.includes(day)?day.slice(0,3):day).join(', ');
    const attrs=`data-value="${program.id}" data-index="${index}"`;
    const length=durationText(s.duration).replace(/(\d)(h|min)/g,'$1 $2');
    const details=`<i style="background:${planColor(s.color)}"></i><span>${time} | ${length}<small>${icon('sound')}${escapeText(media)} &nbsp;${icon('repeat')}${escapeText(repeat)}</small></span>`;
    const stepData=`data-value="${index}"`;
    const toggle=editing
      ? button('Step options','stepOptions',icon('more'),'step-options',stepData+' aria-expanded="false"')
      : button((enabled?'Disable ':'Enable ')+time,'toggleProgram','','switch',`role="switch" aria-checked="${enabled}" ${attrs}`);
    return `<div class="program-card ${editing?'routine-step':''} ${enabled?'':'disabled-program'}">
      ${button('Edit '+time+' '+media,editing?'openStep':'editProgram',details,'program-details',editing?stepData:attrs)}
      ${toggle}
    </div>`;
  }).join('');
}
function toggleProgram({value,index}){
  if(page==='agePreview'){
    const item=pendingPlan.find(p=>p.key===value);
    item.enabled=!item.enabled;
    return render(false);
  }
  const p=state.programs.find(item=>item.id===value);
  if(!p.steps)p.enabled=!p.enabled;
  else {
    const steps=p.steps.map(s=>({...s}));
    if(!p.enabled)steps.forEach((s,i)=>s.disabled=i!==Number(index));
    else steps[index].disabled=!steps[index].disabled;
    const active=steps.filter(s=>!s.disabled);
    if(active.slice(0,-1).some(s=>s.duration<0))return toast('Only the last step can run without a limit');
    if(active.length)commitRoutine({...p,steps,enabled:true});
    else p.enabled=false;
  }
  persist();render(false);
}

Object.assign(handlers,{
  toggleProgram,
  startPlan:()=>nav('ageBabies'),
  addProgram:()=>{rememberPanelScroll();nav(state.planBabyIndex==null?'ageBabies':'types')},
  switchBaby:()=>{rememberPanelScroll();nav('ageBabies')},
  editProgram:({value})=>{
    if(page==='agePreview'){
      editingPlanKey=value;
      routine=pendingPlan.find(p=>p.key===value);
      return openStep(0);
    }
    const item=state.programs.find(p=>p.id===value);
    beginRoutine(Object.keys(slots).find(k=>slots[k].group===item.group),item);
  },
  chooseType:({value})=>beginRoutine(value),
  routineBack,saveRoutine,ageNext,
  confirmReplacePlan:()=>{
    if(page==='agePreview' && layerStack.at(-1)?.name==='replacePlan')saveSleepPlan();
  },
  pickBaby:selectProgramBaby,
  ageStart:()=>startSchedule(state.planBabyIndex),
  editProfiles:()=>nav('ageProfiles'),
  profileForm:({value})=>layer('profileForm',{index:value===undefined?-1:Number(value)}),
  saveProfile:()=>{
    const name=layers.querySelector('#profile-name').value.trim();
    if(!name)return toast('Enter a name');
    const index=layerStack.at(-1).index;
    const list=[...profiles()];
    list[index<0?list.length:index]=name;
    state.planBabies=list;
    persist();
    popLayer();
  },
  exitSchedule:()=>{
    clearTimeout(generationTimer);
    pendingPlan=null;
    currentBaby=state.planBabyIndex;
    nav(needsProgramSetup()?'home':'types');
  },
  applyPlan:()=>{
    if(state.programs.length)return layer('replacePlan');
    saveSleepPlan();
  },
  openStep:({value})=>openStep(Number(value)),
  stepOptions,
  menuEdit:()=>openStep(stepIndex),
  menuToggle:()=>{const s=routine.steps[stepIndex];s.disabled=!s.disabled;render(false);screen.querySelectorAll(".step-options")[stepIndex]?.focus({preventScroll:true})},
  menuRemove:()=>{routine.steps.splice(stepIndex,1);render(false);screen.querySelector(".add-step").focus({preventScroll:true})},
  confirmDeleteProgram:()=>{state.programs=state.programs.filter(p=>p.id!==routine.id);finishRoutine()},
  toggleSound:()=>{
    if(draft.sound){draft.lastSound=draft.sound;draft.sound=''}
    else {if(!draft.lastSound&&!draft.volume)draft.volume=25;draft.sound=draft.lastSound||quickSounds[0]}
    syncPreview();render(false);
  },
  toggleLight:()=>{
    if(draft.color==='Off'){
      draft.color=draft.lastColor||'Yellow';
      lightTab=gradients.some(([name])=>name===draft.color)?'Colorful':'Single Color';
    }else setColor('Off');
    render(false);
  },
  toggleFade:()=>{draft.fadeEnabled=!draft.fadeEnabled;render(false)},
});
if(firstPreview){page='home';selectedTab='program'}
render();
