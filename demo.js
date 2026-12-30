'use strict';

const strokes = {
  pencil:'M15 5l4 4M4 16L17 3a2.83 2.83 0 0 1 4 4L8 20l-5 1z',
  eye:'M2 12Q12 -4 22 12Q12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  eyeOff:'M2 2l20 20M6 6Q3 8 2 12q6 10 15 6M10 5q7-1 12 7l-3 4M9 9a4 4 0 0 0 6 6',
  trashBin:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
  wavesOff:'M3 3l18 18M10 7q2.5 2 5-1t6 0M3 12q2.3-3 4.6-1.4M15 12q3-4 6 0M3 18q3-4 6 0t6 0',
  waves:'M3 6q3-4 6 0t6 0 6 0M3 12q3-4 6 0t6 0 6 0M3 18q3-4 6 0t6 0 6 0',

  back:'M15 5l-7 7 7 7', next:'M9 5l7 7-7 7', down:'m5 9 7 7 7-7', close:'m6 6 12 12M18 6 6 18', check:'m4 12 5 5L20 6',
  power:'M12 2v10M6 5a9 9 0 1 0 12 0', dots:'M5 12h.01M12 12h.01M19 12h.01', more:'M12 5h.01M12 12h.01M12 19h.01',
  sound:'M9 18V5l11-3v13M9 8l11-3M9 17a3 2 0 1 0 0 2M20 14a3 2 0 1 0 0 2', star:'M4 19V5l8 9 8-9v14',
  calendar:'M4 5h16v15H4zM4 9h16M8 3v4m8-4v4', lock:'M6 10h12v11H6zM8 10V6a4 4 0 0 1 8 0v4m-4 4v3',
  unlock:'M6 10h12v11H6zM8 10V6a4 4 0 0 1 8-1m-4 9v3', wifi:'M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0m-4 3h.01',
  bluetooth:'M6 6l12 12-6 4V2l6 4L6 18', battery:'M2 6h18v12H2zM22 10v4M5 9h12v6H5z',
  signal:'M3 19v-3m6 3v-7m6 7V8m6 11V4', play:'M8 4q-2-1-2 1v14q0 2 2 1l12-7q2-1 0-2z', pause:'M7 5h3v14H7zm7 0h3v14h-3z',
  previous:'M5 4v16m15-15L8 12l12 7z', forward:'M19 4v16M4 5l12 7-12 7z',
  volume:'M3 9h4l5-4v14l-5-4H3zm12 0c2 2 2 4 0 6m2-9c4 3 4 9 0 12',
  sun:'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2',
  timer:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4v5l4 2',
  hourglass:'M6 3h12M6 21h12M7 3c0 6 5 7 5 9s-5 3-5 9m10-18c0 6-5 7-5 9s5 3 5 9',
  camera:'M3 7h5l2-3h4l2 3h5v13H3zM12 9a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  circle:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', meditation:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 4h.01',
  waves:'M3 6q3-4 6 0t6 0 6 0M3 12q3-4 6 0t6 0 6 0M3 18q3-4 6 0t6 0 6 0',
  cloud:'M7 17h11a4 4 0 0 0 0-8 6 6 0 0 0-11-1 4.5 4.5 0 0 0 0 9z',
  storm:'M7 15a4 4 0 1 1 0-8 5 5 0 0 1 10 1 3.5 3.5 0 0 1 0 7m-4-3-3 5h4l-3 5',
  birds:'M2 9q4-4 8 1 4-2 6 2m-2 3q3-3 5 1l3 1',
  wind:'M3 7h12a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M6 17h6a3 3 0 1 1-3 3',
  rain:'M7 15h11a4 4 0 0 0 0-8 6 6 0 0 0-11-1 4.5 4.5 0 0 0 0 9zm0 4-1 2m6-2-1 2m6-2-1 2',
  repeat:'M3 11V7h15l-3-3m6 9v4H6l3 3', moon:'M20 16A9 9 0 0 1 8 4 9 9 0 1 0 20 16z',
  bed:'M2 6v14m20-9v9M2 17h20M3 11h18v6H3m3-8h4v2',
  home:'m2 11 10-8 10 8v10H2zM9 21v-6h6v6', device:'M5 7l7-4 7 4v10l-7 4-7-4zm7 4v6', community:'M20 4C9 3 3 9 5 16s14 4 15-12zM3 21 17 7',
  person:'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm-8 18c0-9 16-9 16 0z',
  pencil:'m4 16 12-12 4 4L8 20H4zm9-9 4 4', speaker:'M4 5h13v16H4zM10.5 10h.01m0 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 3l4 4-4 4V3z',
  settings:'M12 4l7 4v8l-7 4-7-4V8zm0 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  copy:'M8 7h12v14H8zM4 17V3h12',
  mute:'M3 9h4l5-4v14l-5-4H3zm13 0 5 6m0-6-5 6M3 3l18 18',
  fan:'M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0m2-2c-5-4-2-8 1-7 2 1 2 4-1 7m2 3c6-2 9 2 6 4-2 2-5-1-6-4m-4 0c1 6-3 8-5 6-2-2 1-5 5-6',
  train:'M5 4h14v13H5zM5 10h14m-9-6v6m-2 4h.1m8 0h.1M8 17l-3 4m11-4 3 4',
  drops:'M7 4c0 3-4 5-4 8a4 4 0 0 0 8 0c0-3-4-5-4-8zm10 3c0 3-4 5-4 8a4 4 0 0 0 8 0c0-3-4-5-4-8z'
};

function icon(name, extra = '') {
  const solid = ['play','pause','previous','forward'].includes(name);
  return `<svg class="${extra}" viewBox="0 0 24 24" fill="${solid ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${['dots','more'].includes(name) ? 3 : 1.6}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${strokes[name] || strokes.sound}"/></svg>`;
}
function escapeText(value) {
  return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
}
function button(label, action, content, style = '', data = '') {
  return `<button type="button" aria-label="${escapeText(label)}" class="${style}" data-action="${action}" ${data}>${content}</button>`;
}
function round(label, action, glyph, data = '') {
  return button(label, action, icon(glyph), 'round', data);
}
const image = (name, alt = '') => `<img src="assets/${name}.webp" alt="${alt}">`;
const trackDefault = "Brahms' Lullaby";
const localGroups = {
  'Natural Sound': ['Birds','Crickets','Frogs','Wind','Drizzle','Heavy Rain','Thunderstorm','Ocean Waves','Stream','Water Drops','Campfire','Train'],
  'Fan Sound': ['Fan 1','Fan 2','Fan 3'],
  'White Noise': ['White Noise 1','White Noise 2','White Noise 3','Pink Noise','Brown Noise'],
  'For Baby': ["Baby, Don’t Cry",trackDefault,'Twinkle Twinkle Little Star','Merry Christmas','Silent Night','London Bridge','Calming Melody','Für Elise','Piano Sound','Meditation','Shush','Heartbeat','Breathing','Womb']
};
const onlineSounds = ['Forest','WhalesWater','WhiteNoise4','CoffeeGrinder12','CeramicBellSmall'];
const quickSounds = ['Meditation','Twinkle Twinkle Little Star','Ocean Waves','Thunderstorm','Birds'];
const soundIcons = {'Birds':'birds','Wind':'wind','Drizzle':'rain','Heavy Rain':'rain','Thunderstorm':'storm','Ocean Waves':'waves','Stream':'waves','Meditation':'meditation','Frogs':'birds','Crickets':'meditation','Fan 1':'fan','Fan 2':'fan','Fan 3':'fan','Train':'train','Water Drops':'drops','White Noise 1':'meditation','White Noise 2':'waves','White Noise 3':'waves','Pink Noise':'waves','Brown Noise':'waves'};
const soundSequence = Object.values(localGroups).flat().concat(onlineSounds);
const colors = [['Off','transparent'],['Red','#ff536c'],['Orange','#ffb54f'],['Yellow','#fae64d'],['Green','#58f693'],['Cyan','#36e3f4'],['Blue','#5a9ef8'],['Purple','#f052f5'],['Peach','#ffceb0'],['Warm White','#ffe3b4']];
const gradients = [['Rainbow','linear-gradient(135deg,red,#ffdb00,#14cd38,#003bff,#a000ff)'],['Gradient','linear-gradient(135deg,#201859,#7562ae,#ff97cb)'],['Spring','linear-gradient(135deg,#cdd8e7,#f3c4dd,#a2e767)'],['Beach','linear-gradient(135deg,#00b9bf,#15d9b3,#ffd674)'],['Autumn','linear-gradient(135deg,#a65c00,#e89c32,#a32f24)'],['Winter','linear-gradient(135deg,#d2f4f5,#76c7ed,#2365c9)']];
const groups = [['Wake Up','sun'],['Nap Time','bed'],['Bedtime','moon']];
const sceneDefaults = {name:'', sound:'', duration:30, volume:50, brightness:30, color:'Off', cover:'relax'};
const programDefaults = {...sceneDefaults, color:'Orange', brightness:50, start:'19:30', repeat:'Daily', group:'Bedtime', enabled:true};
const seedPrograms = [
  {...programDefaults,id:'wake',name:'睡醒',start:'08:30',duration:60,sound:'Birds',color:'Yellow',volume:0,group:'Wake Up'},
  {...programDefaults,id:'nap1',name:'Nap Time',start:'09:00',duration:90,sound:'Fan 1',color:'Red',group:'Nap Time'},
  {...programDefaults,id:'nap2',name:'Nap Time',start:'12:30',duration:90,sound:'Fan 1',color:'Red',group:'Nap Time'},
  {...programDefaults,id:'nap3',name:'Nap Time',start:'15:30',duration:30,sound:'Drizzle',color:'Red',group:'Nap Time'},
  {...programDefaults,id:'bed',name:'Bedtime',start:'19:30',duration:-1,sound:'Frogs',color:'Orange'}
];
const initial = {
  name:'WN08 BE', scenes:[
    {...sceneDefaults,id:'relax',name:'Relax Mode',sound:'Birds'},
    {...sceneDefaults,id:'sleep',name:'Sleep Mode',sound:'Birds',cover:'sleep'}
  ],
  programs:[], plan:false, locked:true, power:true,
  volume:50, brightness:50, color:'Off', digital:7, warm:0, indicator:false,
  track:trackDefault, playing:false, timerEnd:0
};
// A separate review tab can walk through setup without changing a saved demo.
const firstPreview=location.hash==='#first-program';
const demoStorage=()=>firstPreview?sessionStorage:localStorage;
const demoKey=firstPreview?'wn08-first-program':'wn08-demo';
let saved = {};
try { saved = JSON.parse(demoStorage().getItem(demoKey) || '{}'); } catch {}
const state = {...initial,...saved,playing:false};
const phone = document.querySelector('#phone');
const screen = document.querySelector('#screen');
const layers = document.querySelector('#layers');
const toastElement = document.querySelector('#toast');
let page = 'devices';
let selectedTab = 'favorite';
let soundSource = 'Local Sound';
let pickerSource = 'Local Sound';
let closedPanel = false;
let scrollPositions = {};
let layerStack = [];
let draft = null;
let draftKind = '';
let previewBefore = null;
let lightTab = 'Single Color';
let timeDraft = 0;
let repeatDraft = [];
let startDraft = '19:30';
let menuPosition = {};
let toastTimeout;
let feedbackTimeout;
let deviceLoading = false;
let audioContext;
let audioSource;
let audioGain;
let audioFilter;

function persist() {
  try { demoStorage().setItem(demoKey, JSON.stringify(state)); } catch {}
}
function fit() {
  const viewport = document.querySelector('#viewport');
  const mobile = innerWidth <= 550;
  const scale = Math.min(innerWidth / 440, innerHeight / 956, 1);
  const actualScale = mobile ? innerWidth / 440 : scale;
  const height = mobile ? innerHeight / actualScale : 956;
  phone.style.height = `${height}px`;
  phone.style.transform = `scale(${actualScale})`;
  viewport.style.width = `${440 * actualScale}px`;
  viewport.style.height = `${height * actualScale}px`;
}
function toast(message) {
  clearTimeout(toastTimeout);
  toastElement.textContent = message;
  toastElement.hidden = false;
  toastTimeout = setTimeout(() => { toastElement.hidden = true; }, 2100);
}
function showFeedback(kind) {
  const feedback = document.querySelector('#feedback');
  clearTimeout(feedbackTimeout);
  feedback.className = kind === 'loading' ? 'loading' : 'audio-feedback';
  feedback.innerHTML = kind === 'loading' ? '<i></i><span>loading</span>' : icon(kind);
  feedback.hidden = false;
  feedbackTimeout = setTimeout(()=>{feedback.hidden=true;}, kind === 'loading' ? 370 : 620);
}
function nav(name) {
  page = name;
  layerStack = [];
  render();
}
function rememberPanelScroll() {
  const panel = screen.querySelector('.panel-scroll');
  if (panel) scrollPositions[selectedTab + (selectedTab === 'sound' ? soundSource : '')] = panel.scrollTop;
}
function appbar(title, backAction, right = '', subtitle = '') {
  return `<header class="appbar">${round(backAction === 'cancelEditor' ? 'Close' : 'Back', backAction, backAction === 'cancelEditor' ? 'close' : 'back')}<h1>${escapeText(title)}${subtitle}</h1><div class="right">${right}</div></header>`;
}
function row(label, action, glyph = '', value = '', extra = '') {
  const next = action ? icon('next','chevron') : '';
  const inner = `${glyph ? icon(glyph) : ''}<span>${escapeText(label)}</span>${value ? `<span class="value">${escapeText(value)}</span>` : ''}${next}`;
  return action ? button(label,action,inner,`row ${extra}`) : `<div class="row ${extra}">${inner}</div>`;
}
function section(label) { return `<div class="section-label">${label}</div>`; }
function durationText(value) {
  if (value == null) return '';
  if (value < 0) return 'No limit';
  if (value === 0) return '0min';
  const hours = Math.floor(value / 60);
  const minutes = value % 60;
  return [hours ? hours + 'h' : '', minutes ? minutes + 'min' : ''].filter(Boolean).join(' ');
}
function segment(labels, active, action) {
  return `<div class="segment">${labels.map(label => button(label,action,escapeText(label),label === active ? 'selected' : '',`data-value="${label}" aria-pressed="${label === active}"`)).join('')}</div>`;
}
function slider(label, key, value, glyph, max = 100, suffix = '%') {
  return `<label class="slider">${icon(glyph)}<input aria-label="${label}" type="range" min="0" max="${max}" value="${value}" data-field="${key}" data-suffix="${suffix}" style="--fill:${value / max * 100}%"><output>${value}${suffix}</output></label>`;
}
function settingSwitch(label, checked, action, value = '') {
  return button(label, action, '', 'switch', `role="switch" aria-checked="${checked}" data-value="${value}"`);
}
function deviceHome() {
  const cards = [
    ['cyan','Momcozy Smart White Noi…','battery',''],
    ['dream','DreamSync Tech','offline',''],
    ['wn08',state.name,'charging','openDevice']
  ];
  const status = mode => {
    if (mode === 'offline') return '<span class="device-card-offline">Offline</span>';
    const charging = mode === 'charging';
    return `<span class="device-battery ${charging ? 'charging' : ''}" role="img" aria-label="${charging ? 'Charging' : 'Battery'}">
      ${charging ? '<svg viewBox="0 0 12 16" aria-hidden="true"><path fill="currentColor" d="M7 0 0 9h5l-1 7 8-10H7z"/></svg>' : ''}
    </span>`;
  };
  return `<header class="device-bar"><h1>My Device</h1><button aria-label="Add Device" disabled>＋</button></header>
    <div class="device-feed"><div class="pump">${image('pump')}<small>Last Pump</small><strong>2025-11-28</strong><div class="pump-facts"><span><small>Last Time</small>17:28</span><span><small>Last Volume</small>7.00 oz</span></div></div>
    ${cards.map(([asset,name,detail,action]) => button(name,action,`${image(asset)}<span class="device-card-copy"><b>${escapeText(name)}</b>${status(detail)}</span>${icon('next')}`,'device-card',action ? '' : 'disabled')).join('')}</div>
    <nav class="device-nav" aria-label="App navigation">${[['Home','home'],['Device','device'],['Community','community'],['Me','person']].map(([name,glyph])=>`<button type="button" class="${name==='Device'?'active':''}" disabled>${icon(glyph)}${name}</button>`).join('')}</nav>`;
}
function soundList(source, action, selection = '') {
  const item = (name, online = false) => button(name,action,`<span class="round">${(online ? image('online') : icon(soundIcons[name] || 'sound'))}</span><span>${escapeText(name)}</span>`,`sound-row ${selection === name ? 'selected' : ''}`,`data-value="${escapeText(name)}"`);
  const content = source === 'Online Sound' ? onlineSounds.map(name => item(name,true)).join('') :
    Object.entries(localGroups).map(([group,sounds]) => `<h3>${group}</h3>${sounds.map(name=>item(name)).join('')}`).join('');
  return `<div class="sound-list">${content}</div>`;
}
function favoriteContent() {
  return state.scenes.map(scene => `<div class="scene-wrap">${button(scene.name,'playScene',`${image(scene.cover)}<span><strong>${escapeText(scene.name)}</strong><small>${escapeText(scene.sound || 'No Sound')} · ${durationText(scene.duration)}</small></span>`,'scene',`data-value="${scene.id}"`)}${button('Options for ' + scene.name,'sceneMenu',icon('more'),'scene-menu',`data-value="${scene.id}"`)}</div>`).join('');
}
function needsProgramSetup(){
  return state.planBabyIndex==null && !state.programs.length;
}
function programGroupTitle(group) {
  return {'Wake Up':'Time to Rise',Bedtime:'Time for Bed'}[group] ?? group;
}
function programContent() {
  if(needsProgramSetup())return `<div class="empty-program">${image('program')}<p>Select a sleep plan based on your baby's age.</p></div>`;

  if(!state.programs.length)return '<div class="empty-program">Add a program to get started.</div>';
  return groups.map(([group,glyph]) => {
    const entries = state.programs.filter(program => program.group === group).sort((a,b)=>a.start.localeCompare(b.start));
    if (!entries.length) return '';
    return `<section class="program-group"><h3>${icon(glyph)}${programGroupTitle(group)}</h3>${entries.map(program=>programCards(program)).join('')}</section>`;
  }).join('');
}
function home() {
  const title = selectedTab === 'favorite' ? 'Favorite' : selectedTab === 'sound' ? 'Sound' : 'Program';
  const controls = [['favorite','Favorite','star'],['sound','Sound','sound'],['program','Program','calendar']];
  const shortcuts = round(state.power ? 'Turn device off' : 'Turn device on','power','power') + round('Device options','deviceMenu','dots');
  const connection = `<span class="connect">${icon('battery')}${icon('wifi')}${icon('bluetooth')}</span>`;
  const playingPanel = layerStack[0]?.name === 'player';
  const isOpen = !closedPanel && state.power && !playingPanel;
  const heading = selectedTab === 'program' && state.planBabyIndex != null
    ? programBabyHeading()
    : button('Collapse ' + title,'collapse',`<span>${title}</span>${icon('down')}`,'panel-heading');
  const panel = isOpen ? `<section class="control-panel">${heading}
    ${selectedTab === 'sound' ? segment(['Local Sound','Online Sound'],soundSource,'soundSource') : ''}
    <div class="panel-scroll">${selectedTab === 'favorite' ? favoriteContent() : selectedTab === 'sound' ? soundList(soundSource,'selectTrack',state.playing ? state.track : '') : programContent()}</div>
    ${selectedTab === 'favorite' ? button('Add','addScene','＋ &nbsp;Add','panel-action') : selectedTab === 'program' && needsProgramSetup() ? button('Get Started','startPlan','Get Started','panel-action') : selectedTab === 'program' ? button('Add Program','addProgram','＋ &nbsp;Add Program','panel-action program-add') : ''}
  </section>` : '';
  const light = state.color === 'Off' ? '' : `style="background:${colorValue(state.color)}"`;
  return `${appbar(state.name,'devices',shortcuts,connection)}
  ${state.locked && !deviceLoading ? button('Child Lock','toggleLock',icon('lock')+'Child Lock','lock-tag') : ''}
  ${panel}<div class="device-controls" ${playingPanel ? 'hidden' : ''}>
    <nav class="tabs" aria-label="Device controls">${controls.map(([key,label,glyph])=>button(label,'tab',icon(glyph)+label,isOpen&&selectedTab===key?'selected':'',`data-value="${key}" aria-pressed="${isOpen&&selectedTab===key}"`)).join('')}</nav>
    <div class="mini">${button('Open player','openPlayer',`<i class="light-ring" ${light}></i><span class="track">${escapeText(deviceLoading ? '' : state.track)}</span>`,'mini-open')}${button(state.playing?'Pause':'Play','togglePlayback',icon(state.playing?'pause':'play'),'mini-play')}</div></div>`;
}
function colorValue(name) {
  return [...colors,...gradients].find(([label])=>label===name)?.[1] || (/^#[0-9a-f]{6}$/i.test(name) ? name : '#ffb54f');
}
function palette(items, current, labeled = false) {
  return `<div class="palette">${items.map(([name,color]) => `<div class="swatch-wrap">${button(name,'color','',`swatch ${name==='Off'?'none':''} ${current===name?'selected':''}`,`data-value="${name}" style="--color:${color}" aria-pressed="${current===name}"`)}${labeled?name:''}</div>`).join('')}${labeled?'':`<div class="swatch-wrap">${button('Custom color','openCustom','<span>＋</span>','swatch custom')}</div>`}</div>`;
}
function editor() {
  const program = draftKind === 'program';
  const title = program ? (draft.id ? 'Edit Program' : 'Add Program') : (draft.id ? 'Edit' : 'Add a Scene');
  const label = program ? 'Program Name' : 'Scene Name';
  return `${appbar(title,'cancelEditor',round(previewBefore?'Stop preview':'Preview','preview',previewBefore?'pause':'play')+round('Save','saveEditor','check'))}
  <div class="scroll editor ${program && draft.id ? 'with-delete' : ''}">
    <label class="form-label" for="edit-name">${label}</label><input id="edit-name" class="textbox" placeholder="Enter a name" maxlength="40" data-field="draft.name" value="${escapeText(draft.name)}">
    ${program?'':section('Appearance')+row('Scene Background','background','camera')}
    ${section('Timer')}<div class="settings-group">${program?row('Start Time','openStart','timer',draft.start)+row('Repeat','openRepeat','repeat',draft.repeat):''}${row('Duration','duration','hourglass',durationText(draft.duration))}</div>
    ${section('Sounds')}<div class="sound-grid">${quickSounds.map(name=>button(name,'draftSound',`<span class="round">${icon(soundIcons[name] || 'sound')}</span><span>${name}</span>`,`sound-tile ${draft.sound===name?'selected':''}`,`data-value="${name}"`)).join('')}${button('See All','editorSounds',`<span class="round">${icon('dots')}</span><span>See All</span>`,'sound-tile')}</div>
    ${slider('Scene volume','draft.volume',draft.volume,'volume')}
    ${section(program?'Light Effect':'Light Effects')}${segment(['Single Color','Colorful'],lightTab,'lightTab')}
    ${palette(lightTab==='Single Color'?colors:gradients,draft.color,lightTab==='Colorful')}
    ${slider('Scene brightness','draft.brightness',draft.brightness,'sun')}
  </div>${program && draft.id ? `<div class="settings-footer">${button('Delete','deleteProgram','Delete','pill editor-delete')}</div>` : ''}`;
}
function settingsPage() {
  const settings = page === 'settings';
  const titles = {settings:'Settings',info:'Device Info',brightness:'Brightness',share:'Share Device',speaker:'Speaker Mode'};
  const backAction = settings || page === 'speaker' ? 'backHome' : 'settings';
  let contents = '';
  let footer = '';
  if (settings) {
    contents = button('Device Info','info',`${image('warm')}<span>${escapeText(state.name)}</span>${icon('next','chevron')}`,'row top-row') +
      section('Device Settings') + row('Brightness','brightness') + section('Other') +
      `<div class="settings-group">${row('Share Device','share')}${row('OTA Upgrade','ota','','45')}</div>`;
    footer = `<div class="settings-footer">${button('Delete Device','deleteDevice','Delete Device','pill')}${button('Remove Device & Clear Data','clearDevice','Remove Device &amp; Clear Data','pill danger')}</div>`;
  } else if (page === 'info') {
    contents = `<div class="settings-group">${row('Device Name','rename','',state.name)}
      ${button('Copy serial number','copySerial',`<span>SN</span><span class="value">WN08-DEMO-0004</span>${icon('copy')}`,'row')}
      ${row('Wi-Fi','wifi')}${row('MAC Address','','','02:00:00:00:00:08')}</div>`;
  } else if (page === 'brightness') {
    contents = `<section class="card"><h3>Digital Brightness</h3>${image('digital')}${slider('Digital Brightness','digital',state.digital,'sun',15,'')}</section>
      <section class="card"><h3>Warm Light Brightness</h3>${image('warm')}${slider('Warm Light Brightness','warm',state.warm,'sun')}</section>
      <section class="card"><h3 class="card-title">Indicator Light Switch ${settingSwitch('Indicator Light Switch',state.indicator,'indicator')}</h3><p>When enabled, the device indicator light will temporarily turn off. It will return to normal after the device restarts.</p>${image('indicator')}</section>`;
  } else if (page === 'share') {
    contents = '<label class="form-label" for="share-field">Share Device</label><input id="share-field" class="textbox" placeholder="Enter phone number or email" inputmode="email">';
    footer = `<div class="settings-footer">${button('Share Device','submitShare','Share Device','pill')}</div>`;
  } else {
    contents = `<section class="card speaker-card">${icon('speaker')}<h3>Speaker Mode</h3><p>Use this device as a Bluetooth speaker</p>${button('Switch','switchSpeaker','Switch','pill')}</section>
      <p class="speaker-copy">Go to Phone Settings &gt; Bluetooth and select “WN08 Speaker” from the device list.</p>${image('speaker','Bluetooth settings').replace('<img','<img class="speaker-image"')}`;
  }
  return `${appbar(titles[page],backAction)}<div class="scroll settings">${contents}</div>${footer}`;
}
function layer(name, data = {}) {
  layerStack.push({name,...data});
  render(false);
}
function popLayer() {
  layerStack.pop();
  if(page==='ageGenerating')waitForSchedule();
  render(false);
}
function sheet(title, content, size = 'large', confirm = '') {
  return `<section class="sheet ${size}" role="dialog" aria-label="${title}">
    <header>${round('Back','popLayer','back')}<h2>${title}</h2>${confirm ? round('Confirm',confirm,'check') : ''}</header>
    <div class="sheet-body">${content}</div></section>`;
}
function dialog(title, message, confirm, label = 'Confirm', custom = '', style = '') {
  return `<section class="modal ${style}" role="dialog" aria-label="${title}">${style === 'pairing' ? image('pairing') : ''}<h2>${title}</h2>${message ? `<p>${message}</p>` : ''}${custom}
    ${confirm ? button(label,confirm,label,'primary') : ''}${button('Cancel','popLayer','Cancel')}</section>`;
}
function player() {
  const remaining = timerLabel();
  return `<section class="sheet player" role="dialog" aria-label="Player">
    ${button('Minimize player','closePlayer','','grab')}
    <h2>${escapeText(state.track || 'No Sound')}</h2>
    <div class="transport">${button('Previous sound','previousTrack',icon('previous'))}${button(state.playing?'Pause':'Play','togglePlayback',icon(state.playing?'pause':'play'),'play')}${button('Next sound','nextTrack',icon('forward'))}</div>
    ${slider('Volume','volume',state.volume,'volume')}${slider('Light brightness','brightness',state.brightness,'sun')}
    <div class="player-tools">${button('Choose sound','playerSounds',icon('sound')+'Sound')}${button('Light Effect','playerLight',icon('circle')+'Light Effect')}${button('Timer','timer',icon('timer')+`<span data-timer>${remaining}</span>`)}</div></section>`;
}
function timerLabel() {
  const seconds = Math.ceil((state.timerEnd - Date.now()) / 1000);
  if (seconds <= 0) return 'Timer';
  return [Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
}
function wheel(axis, value, unit, max) {
  const format = n => n === -1 ? '∞' : String(n).padStart(2,'0');
  const min = axis === 'Hours' && layerStack.at(-1)?.name === 'duration' && !sequenceEditor() ? -1 : 0;
  const options = Array.from({length:max-min+1},(_,i)=>i+min);
  return `<div class="wheel" data-wheel="${axis}" data-current="${value}">${[-2,-1,0,1,2].map(offset=>{
    const candidate = value + offset;
    if (!offset) return `<select aria-label="${axis}" data-field="${axis}">${options.map(n=>`<option value="${n}" ${n===value?'selected':''}>${format(n)}</option>`).join('')}</select><span>${unit}</span>`;
    if (candidate < min || candidate > max) return '<span></span>';
    return button(axis + ' ' + format(candidate),'wheel',format(candidate),'',`data-axis="${axis}" data-value="${candidate}"`);
  }).join('')}</div>`;
}
function timePicker(kind) {
  const duration = kind === 'duration';
  const hours = timeDraft<0 ? -1 : Math.floor(timeDraft/60);
  const minutes = timeDraft<0 ? 0 : timeDraft%60;
  const presets = [[30,'30','min'],[60,'60','min'],[120,'2','h'],...(duration&&!sequenceEditor()?[[-1,'∞','']]:[])];
  return sheet(duration?'Duration':'Timer',`<div class="wheels">${wheel('Hours',hours,'h',23)}${wheel('Minutes',minutes,'min',59)}</div>
    <div class="presets">${presets.map(([n,label,unit])=>button(n<0?'No limit':n+' minutes','preset',`${label}<small>${unit}</small>`,timeDraft===n?'selected':'',`data-value="${n}"`)).join('')}</div>
    ${duration?'':button('Reset','resetTimer','Reset','reset')}`, duration ? 'duration-sheet' : 'timer-sheet','applyTime');
}
function renderLayer() {
  const top = layerStack.at(-1);
  if (!top) return '';
  const name = top.name;
  const backdrop = button('Dismiss','popLayer','',`scrim ${['deviceMenu','sceneMenu','player','timer'].includes(name) || (layerStack[0]?.name === 'player' && name !== 'custom')?'clear':''}`);
  let panel = '';
  switch (name) {
    case 'player': panel = player(); break;
    case 'deviceMenu':
      panel = `<div class="popover" style="right:16px;top:124px">${button(state.locked?'Child Lock enabled':'Child Lock','toggleLock',icon(state.locked?'lock':'unlock')+'Child Lock')}
        ${button('Speaker Mode','speaker',icon('speaker')+'Speaker Mode')}${button('Settings','settings',icon('settings')+'Settings')}</div>`; break;
    case 'sceneMenu':
      panel = `<div class="popover" style="right:45px;top:${menuPosition.top}px">${button('Edit','editScene',icon('pencil')+'Edit','',`data-value="${top.id}"`)}</div>`; break;
    case 'duration':
    case 'timer': panel = timePicker(name); break;
    case 'sounds': {
      const mode = top.context;
      panel = sheet(mode==='editor'?'Sounds':'Sound',`${mode==='editor'?'':segment(['Local Sound','Online Sound'],pickerSource,'pickerSource')}
        ${soundList(mode==='editor'?'Local Sound':pickerSource,mode==='editor'?'draftSoundPicker':'selectPlayerSound',mode==='editor'?draft.sound:state.track)}`,mode==='editor'?'editor-sounds':'large sound-sheet');
      break;
    }
    case 'light':
      panel = sheet('Light Effects',section('Single Color')+palette(colors,state.color)+section('Colorful')+palette(gradients,state.color,true),'large light-sheet'); break;
    case 'custom': {
      const hues = [0,32,52,96,222,260,291];
      panel = sheet(page === 'editor' ? '' : 'Light Effects',`<div class="custom-grid">${hues.map(hue=>[0,1,2,3,4,5].map((_,i)=>button('Select color '+hue+' '+i,'customColor','','swatch',`data-value="${hue},${i}" style="--color:hsl(${hue} 85% ${18+i*13}%)"`)).join('')).join('')}</div>`,page === 'editor' ? 'editor-colors' : 'large light-sheet'); break;
    }
    case 'background':
      panel = sheet('Scene Background',`<div class="gallery">${['relax','sleep'].map(name=>button(name==='relax'?'Relax background':'Sleep background','setCover',image(name),'',`data-value="${name}"`)).join('')}</div>`); break;
    case 'start': panel=startPanel(); break;
    case 'repeat': panel=repeatPanel(); break;
    case 'exitSchedule':
      panel=dialog('Exiting will not save any changes. Are you sure you want to exit?','','exitSchedule','Confirm','','confirmation'); break;
    case 'profileForm':
      panel=dialog(top.index<0?'Add Baby':"Edit baby's profile",'','saveProfile','Save',
        `<input class="textbox" id="profile-name" aria-label="Baby name" placeholder="Baby name" maxlength="30" value="${escapeText(profiles()[top.index]||'')}">`); break;
    case 'replacePlan':
      panel = dialog('Replace Existing Programs?', 'Saving this sleep plan will replace all existing programs, including those you created manually. This action cannot be undone.', 'confirmReplacePlan', 'Replace'); break;
    case 'discardRoutine':
      panel=dialog('Discard changes?', 'Your changes will not be saved.', 'discardRoutine','Discard'); break;
    case 'runningRoutine':
      panel=dialog('Program in progress', 'This program is running. Save your changes?', 'saveRunning','Save'); break;
    case 'deleteProgram': panel = dialog('Delete Program','Delete this program?','confirmDeleteProgram','Delete'); break;
    case 'deleteDevice':
    case 'clearDevice': panel = dialog(name==='deleteDevice'?'Delete device?':'Remove device and clear all data?','','confirmDeleteDevice','Confirm','','confirmation'); break;
    case 'switchSpeaker':
      panel = dialog('Switch to Bluetooth Speaker mode?','','pairSpeaker','Confirm','','confirmation'); break;
    case 'pair':
      panel = dialog('Pairing With Bluetooth…','For first use, go to your phone’s Settings &gt; Bluetooth and select “WN08 Speaker” from the device list to pair. Pairing may take a few minutes. Please wait.','', 'Confirm','','pairing'); break;
    case 'rename':
      panel = dialog('Device Name','','saveName','Save',`<input id="device-name" class="textbox" aria-label="Device Name" maxlength="32" value="${escapeText(state.name)}">`); break;
    case 'wifi': panel = dialog('Wi-Fi','Connected to Demo Wi-Fi'); break;
  }
  return backdrop + panel;
}
const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

function render(animate = true) {
  const oldPanel = screen.querySelector('.panel-scroll');
  const oldEditor = screen.querySelector('.editor');
  const oldScroll = screen.querySelector('.scroll');
  const oldSheet = layers.querySelector('.sheet-body');
  const oldSheetKey = layers.dataset.layer;
  const top = layerStack.at(-1);
  const sheetKey = top?.name === 'sounds' ? 'sounds:' + pickerSource : top?.name || '';
  const key = selectedTab + (selectedTab === 'sound' ? soundSource : '');
  const panelY = (screen.dataset.panel === key ? oldPanel?.scrollTop : null) ?? scrollPositions[key];
  const editorY = oldEditor?.scrollTop;
  const settingsY = screen.dataset.route === page ? oldScroll?.scrollTop : 0;
  const sheetY = sheetKey === oldSheetKey ? oldSheet?.scrollTop : 0;
  phone.className = page === 'devices' ? 'device-list' : page === 'home' || page.startsWith('age') ? 'night' : '';
  screen.innerHTML = routineViews[page] ? routineViews[page]() : page === 'devices' ? deviceHome() : page === 'home' ? home() : page === 'editor' ? editor() : settingsPage();
  layers.innerHTML = renderLayer();
  screen.inert = layerStack.length > 0;
  if (layerStack.length) screen.setAttribute('aria-hidden','true');
  else screen.removeAttribute('aria-hidden');
  screen.dataset.route = page;
  screen.dataset.panel = key;
  layers.dataset.layer = sheetKey;
  const newPanel = screen.querySelector('.panel-scroll');
  const newEditor = screen.querySelector('.editor');
  const newScroll = screen.querySelector('.scroll');
  const newSheet = layers.querySelector('.sheet-body');
  if (newPanel && panelY != null) newPanel.scrollTop = panelY;
  if (newEditor && editorY != null) newEditor.scrollTop = editorY;
  else if (newScroll && settingsY) newScroll.scrollTop = settingsY;
  if (newSheet && sheetY) newSheet.scrollTop = sheetY;
  if (!animate && oldSheetKey === sheetKey) layers.querySelector('.sheet')?.style.setProperty('animation','none');
}
function startEditor(kind, id) {
  rememberPanelScroll();
  draftKind = kind;
  const list = kind === 'scene' ? state.scenes : state.programs;
  const newScene = {...sceneDefaults,color:'Orange'};
  const newProgram = {...programDefaults,start:'',repeat:'',duration:null,color:'Off',volume:30};
  draft = {...(list.find(item=>item.id===id) || (kind==='scene'?newScene:newProgram))};
  lightTab = gradients.some(([name])=>name===draft.color) ? 'Colorful' : 'Single Color';
  nav('editor');
}
function stopPreview() {
  if (!previewBefore) return;
  Object.assign(state,previewBefore);
  previewBefore = null;
  updateAudio();
}
function endEditor(save) {
  if (save && !draft.name.trim()) {
    toast('Enter a name');
    screen.querySelector('#edit-name').focus();
    return;
  }
  if (save && draftKind === 'program' && !draft.start) { layer('start'); return; }
  stopPreview();
  if (save) {
    const list = draftKind === 'scene' ? state.scenes : state.programs;
    draft.name = draft.name.trim();
    if (draftKind === 'program') {
      draft.repeat ||= 'Daily';
      draft.duration ??= -1;
    }
    const index = list.findIndex(item=>item.id===draft.id);
    if (index >= 0) list[index] = draft;
    else list.push({...draft,id:'item-' + Date.now()});
    persist();
  }
  draft = null;
  nav('home');
}
function preview() {
  if (previewBefore) {
    stopPreview();
  } else {
    previewBefore = {track:state.track,playing:state.playing,volume:state.volume};
    Object.assign(state,{track:draft.sound,playing:!!draft.sound,volume:draft.volume});
    updateAudio();
  }
  render(false);
}
function updateAudio() {
  if (!state.playing || !state.track) {
    if (audioGain) audioGain.gain.setTargetAtTime(0,audioContext.currentTime,.04);
    return;
  }
  try {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const length = audioContext.sampleRate * 4;
      const buffer = audioContext.createBuffer(1,length,audioContext.sampleRate);
      const data = buffer.getChannelData(0);
      let smoothed = 0;
      for (let i=0;i<length;i++) {
        smoothed = .92 * smoothed + .08 * (Math.random() * 2 - 1);
        data[i] = Math.max(-1, Math.min(1,smoothed * 3));
      }
      audioSource = audioContext.createBufferSource();
      audioSource.buffer = buffer;
      audioSource.loop = true;
      audioFilter = audioContext.createBiquadFilter();
      audioFilter.type = 'lowpass';
      audioGain = audioContext.createGain();
      audioGain.gain.value = 0;
      audioSource.connect(audioFilter).connect(audioGain).connect(audioContext.destination);
      audioSource.start();
    }
    const variation = [...state.track].reduce((sum,char)=>sum+char.charCodeAt(0),0);
    audioFilter.frequency.setTargetAtTime(220 + variation % 3000,audioContext.currentTime,.1);
    audioGain.gain.setTargetAtTime(state.volume / 100 * .19,audioContext.currentTime,.05);
    audioContext.resume().catch(()=>{});
  } catch {}
}
function changeTrack(track, playing = true) {
  state.track = track;
  state.playing = playing;
  state.power = true;
  updateAudio();
  persist();
}
function moveTrack(step) {
  const index = soundSequence.indexOf(state.track);
  const nextIndex = index < 0 ? (step > 0 ? 0 : soundSequence.length - 1) : (index+step+soundSequence.length)%soundSequence.length;
  changeTrack(soundSequence[nextIndex],state.playing);
}
function refreshTimePicker() {
  const values = {Hours:timeDraft < 0 ? -1 : Math.floor(timeDraft/60), Minutes:Math.max(0,timeDraft)%60};
  for (const column of layers.querySelectorAll('.wheel[data-wheel]')) {
    const axis = column.dataset.wheel;
    const value = values[axis];
    const select = column.querySelector('select');
    if (Number(column.dataset.current) === value) continue;
    const template = document.createElement('template');
    template.innerHTML = wheel(axis,value,axis==='Hours'?'h':'min',axis==='Hours'?23:59);
    const next = Array.from(template.content.firstElementChild.children);
    for (const index of [0,1,4,5]) column.children[index].replaceWith(next[index]);
    select.value = String(value);
    column.dataset.current = String(value);
  }
  for (const preset of layers.querySelectorAll('[data-action="preset"]')) {
    preset.classList.toggle('selected',Number(preset.dataset.value)===timeDraft);
  }
}
function updateWheel(axis, value) {
  if (axis === 'Hours') timeDraft = value < 0 ? -1 : value * 60 + Math.max(0,timeDraft)%60;
  else timeDraft = Math.floor(Math.max(0,timeDraft)/60)*60+value;
  refreshTimePicker();
}
function hslToHex(hue, index) {
  const light = (.18+index*.13);
  const amplitude = .85*Math.min(light,1-light);
  const component = n => {
    const k = (n+hue/30)%12;
    return Math.round(255*(light-amplitude*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0');
  };
  return '#'+component(0)+component(8)+component(4);
}
function setColor(value) {
  if(page==='step' && value==='Off' && draft.color!=='Off') draft.lastColor=draft.color;
  if (page === 'editor'||page==='step') draft.color = value;
  else { state.color = value; persist(); }
}
const handlers = {
  devices:()=>{rememberPanelScroll();nav('devices');},
  openDevice:()=>{
    selectedTab='favorite';
    closedPanel=false;
    deviceLoading=true;
    nav('home');
    showFeedback('loading');
    setTimeout(()=>{deviceLoading=false;if(page==='home')render(false);},380);
  },
  backHome:()=>nav('home'),
  tab:({value})=>{
    rememberPanelScroll();
    if (selectedTab===value && !closedPanel && state.power) closedPanel=true;
    else { selectedTab=value; closedPanel=false; }
    if (!state.power) { state.power=true; closedPanel=false; persist(); }
    render();
  },
  collapse:()=>{rememberPanelScroll();closedPanel=true;render();},
  soundSource:({value})=>{rememberPanelScroll();soundSource=value;render();},
  pickerSource:({value})=>{pickerSource=value;render(false);},
  selectTrack:({value})=>{changeTrack(value);render(false);},
  selectPlayerSound:({value})=>{changeTrack(value);popLayer();},
  deviceMenu:()=>layer('deviceMenu'),
  toggleLock:()=>{
    state.locked=!state.locked;
    persist();
    if (layerStack.at(-1)?.name==='deviceMenu') popLayer(); else render(false);
  },
  power:()=>{
    state.power=!state.power;
    closedPanel=true;
    if (!state.power) { state.playing=false; updateAudio(); }
    persist();render(false);
    showFeedback(state.power ? 'volume' : 'mute');
  },
  playScene:({value})=>{
    const scene=state.scenes.find(item=>item.id===value);
    Object.assign(state,{volume:scene.volume,brightness:scene.brightness,color:scene.color,timerEnd:scene.duration>0 ? Date.now()+scene.duration*60000 : 0});
    changeTrack(scene.sound,!!scene.sound);render(false);
  },
  sceneMenu:({value},element)=>{
    const rect=element.getBoundingClientRect();
    const phoneRect=phone.getBoundingClientRect();
    menuPosition.top=(rect.bottom-phoneRect.top)*440/phoneRect.width-21;
    layer('sceneMenu',{id:value});
  },
  editScene:({value})=>startEditor('scene',value),
  addScene:()=>startEditor('scene'),
  deleteProgram:()=>layer('deleteProgram'),
  cancelEditor:()=>endEditor(false),
  saveEditor:()=>endEditor(true),
  preview,
  background:()=>layer('background'),
  setCover:({value})=>{draft.cover=value;popLayer();},
  draftSound:({value})=>{draft.sound=page!=='step'&&draft.sound===value?'':value;syncPreview();render(false);},
  editorSounds:()=>layer('sounds',{context:'editor'}),
  draftSoundPicker:({value})=>{draft.sound=value;syncPreview();popLayer();},
  lightTab:({value})=>{lightTab=value;render(false);},
  color:({value})=>{setColor(value);render(false);},
  openCustom:()=>layer('custom'),
  customColor:({value})=>{setColor(hslToHex(...value.split(',').map(Number)));popLayer();},
  openPlayer:()=>{rememberPanelScroll();closedPanel=true;layer('player');},
  closePlayer:()=>popLayer(),
  togglePlayback:()=>{changeTrack(state.track||trackDefault,!state.playing);render(false);if(!layerStack.length)showFeedback(state.playing?'volume':'mute');},
  previousTrack:()=>{moveTrack(-1);render(false);},
  nextTrack:()=>{moveTrack(1);render(false);},
  playerSounds:()=>{pickerSource='Local Sound';layer('sounds',{context:'player'});},
  playerLight:()=>layer('light'),
  duration:()=>{timeDraft=sequenceEditor() && draft.duration<0?30:draft.duration ?? 30;layer('duration');},
  timer:()=>{timeDraft=Math.max(0,Math.ceil((state.timerEnd-Date.now())/60000));layer('timer');},
  preset:({value})=>{timeDraft=Number(value);refreshTimePicker();},
  wheel:({axis,value})=>updateWheel(axis,Number(value)),
  resetTimer:()=>{timeDraft=0;render(false);},
  applyTime:()=>{
    if(layerStack.at(-1)?.name==='duration'){if(!timeDraft)return toast('Set a duration');draft.duration=timeDraft;}
    else {state.timerEnd=timeDraft>0 ? Date.now()+timeDraft*60000 : 0;persist();}
    popLayer();
  },
  openStart:()=>{startDraft=draft.start || '19:30';layer('start');},
  applyStart:()=>{
    if(!validStart(routine.key,startDraft))return toast('Choose a time from '+slots[routine.key].min+' to '+slots[routine.key].max);
    draft.start=startDraft;popLayer();
  },
  openRepeat:()=>{repeatDraft=draft.repeat==='Daily'?[...days]:draft.repeat==='Once'?[]:draft.repeat.split(', ');layer('repeat');},
  day:({value})=>{repeatDraft=repeatDraft.includes(value)?repeatDraft.filter(day=>day!==value):[...repeatDraft,value];render(false);},
  applyRepeat:()=>{draft.repeat=repeatDraft.length===7?'Daily':days.filter(day=>repeatDraft.includes(day)).join(', ')||'Once';popLayer();},
  settings:()=>nav('settings'),
  info:()=>nav('info'),
  brightness:()=>nav('brightness'),
  share:()=>nav('share'),
  speaker:()=>nav('speaker'),
  ota:()=>toast('Already on Latest Version'),
  rename:()=>layer('rename'),
  saveName:()=>{
    const name=layers.querySelector('#device-name').value.trim();
    if(!name){toast('Enter a device name');return;}
    state.name=name;persist();popLayer();
  },
  wifi:()=>layer('wifi'),
  copySerial:()=>{navigator.clipboard?.writeText('WN08-DEMO-0004').catch(()=>{});toast('Demo serial number copied');},
  indicator:()=>{state.indicator=!state.indicator;persist();render(false);},
  submitShare:()=>{
    const input=screen.querySelector('#share-field');
    if(!/^(?:[^\s@]+@[^\s@]+\.[^\s@]+|\+?[\d ()-]{7,20})$/.test(input.value.trim())){toast('Enter a valid phone number or email');input.focus();return;}
    input.value='';toast('Share request simulated');
  },
  switchSpeaker:()=>layer('switchSpeaker'),
  pairSpeaker:()=>{layerStack.pop();layer('pair');},
  deleteDevice:()=>layer('deleteDevice'),
  clearDevice:()=>layer('clearDevice'),
  confirmDeleteDevice:()=>{
    popLayer();
    toast('Device unpaired');
    setTimeout(()=>{if(page==='settings'){nav('devices');toast('Server error. Please try again later (500)');}},550);
  },
  popLayer
};
phone.addEventListener('click',event=>{
  const element=event.target.closest('button[data-action]');
  if(!element || element.disabled) return;
  handlers[element.dataset.action]?.(element.dataset,element);
});
phone.addEventListener('input',event=>{
  const input=event.target;
  const key=input.dataset.field;
  if(!key || ['Hours','Minutes'].includes(key)) return;

  if(input.type==='range'){
    const value=Number(input.value);
    if(key.startsWith('draft.')) draft[key.slice(6)]=value;
    else { state[key]=value;persist(); }
    if(key==='volume') updateAudio();
    if(key==='draft.volume' && previewBefore){state.volume=value;updateAudio();}
    input.style.setProperty('--fill',value/Number(input.max)*100+'%');
    input.nextElementSibling.value=value+input.dataset.suffix;
  } else if(key==='draft.name') draft.name=input.value;
});
phone.addEventListener('change',event=>{
  const axis=event.target.dataset.field;
  if(['Hours','Minutes'].includes(axis)) updateWheel(axis,Number(event.target.value));
});
phone.addEventListener('keydown',event=>{
  if(event.key!=='Escape')return;
  if(document.querySelector('.step-menu'))closeOptions(true);
  else if(layerStack.length)popLayer();
  else if(routineViews[page])routineBack();
  else if(page==='editor')endEditor(false);
  else {
    const back={home:'devices',settings:'home',info:'settings',brightness:'settings',share:'settings',speaker:'home'}[page];
    if(back)nav(back);
  }
});
let dragStart;
layers.addEventListener('pointerdown',event=>{
  const wheel = event.target.closest('.wheel');
  const grab = event.target.closest('.grab');
  if (wheel || grab) dragStart={y:event.clientY,axis:wheel?.dataset.wheel};
});
layers.addEventListener('pointerup',event=>{
  const start = dragStart;
  dragStart=null;
  if (!start) return;
  const distance = event.clientY-start.y;
  if (start.axis && Math.abs(distance)>20) shiftWheel(start.axis, -Math.sign(distance));
  else if (distance>45 && layerStack.at(-1)?.name==='player') popLayer();
});
layers.addEventListener('pointercancel',()=>{dragStart=null;});
layers.addEventListener('wheel',event=>{
  const wheel=event.target.closest('.wheel');
  if (!wheel || Math.abs(event.deltaY)<10) return;
  event.preventDefault();
  shiftWheel(wheel.dataset.wheel, Math.sign(event.deltaY));
},{passive:false});
function shiftWheel(axis, step) {
  const hours=axis==='Hours';
  const value=hours ? (timeDraft<0 ? -1 : Math.floor(timeDraft/60)) : Math.max(0,timeDraft)%60;
  const min=hours && layerStack.at(-1)?.name==='duration' && !sequenceEditor() ? -1 : 0;
  updateWheel(axis,Math.max(min,Math.min(hours?23:59,value+step)));
}
setInterval(()=>{
  if(state.timerEnd && state.timerEnd<=Date.now()){
    state.timerEnd=0;
    state.playing=false;
    updateAudio();
    persist();
    if (page === 'home' && (!layerStack.length || layerStack.at(-1)?.name === 'player')) render(false);
  }
  const label=layers.querySelector('[data-timer]');
  if(label)label.textContent=timerLabel();
},1000);

document.querySelector('.status-icons').innerHTML=icon('signal')+icon('wifi')+icon('battery');
window.addEventListener('resize',fit);
fit();
