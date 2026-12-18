const ICONS = {
  menu:'<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M9.5 19a2.5 2.5 0 0 0 5 0"/>',
  moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4.5"/><line x1="12" y1="19.5" x2="12" y2="22"/><line x1="4.2" y1="4.2" x2="6" y2="6"/><line x1="18" y1="18" x2="19.8" y2="19.8"/><line x1="2" y1="12" x2="4.5" y2="12"/><line x1="19.5" y1="12" x2="22" y2="12"/><line x1="4.2" y1="19.8" x2="6" y2="18"/><line x1="18" y1="6" x2="19.8" y2="4.2"/>',
  dashboard:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  scan:'<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8"/><path d="M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8"/><path d="M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16"/><path d="M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><line x1="4" y1="12" x2="20" y2="12"/>',
  history:'<path d="M3 12a9 9 0 1 0 3-6.7"/><polyline points="3 4 3 9 8 9"/><polyline points="12 8 12 12 15 14"/>',
  analytics:'<line x1="5" y1="20" x2="5" y2="10"/><line x1="12" y1="20" x2="12" y2="5"/><line x1="19" y1="20" x2="19" y2="14"/>',
  reports:'<path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"/><path d="M14 3.5V8h4"/><line x1="8.5" y1="12" x2="15.5" y2="12"/><line x1="8.5" y1="15.5" x2="15.5" y2="15.5"/>',
  crop:'<path d="M12 21c0-6 4-8 8-9-1 6-3 9-8 9Z"/><path d="M12 21c0-7-4-10-8-11 1 7 3 11 8 11Z"/><line x1="12" y1="21" x2="12" y2="10"/>',
  bot:'<rect x="4" y="8" width="16" height="12" rx="2.5"/><circle cx="9" cy="14" r="1.3"/><circle cx="15" cy="14" r="1.3"/><line x1="12" y1="8" x2="12" y2="4"/><circle cx="12" cy="3" r="1.2"/>',
  flask:'<path d="M9 3h6"/><path d="M10 3v6.5L4.8 18a1.6 1.6 0 0 0 1.4 2.4h11.6a1.6 1.6 0 0 0 1.4-2.4L14 9.5V3"/><line x1="7.5" y1="14.5" x2="16.5" y2="14.5"/>',
  book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21Z"/><line x1="4" y1="18.5" x2="20" y2="18.5"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 13.5a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V19.5a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H4.5a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.56-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34H10a1.7 1.7 0 0 0 1-1.55V4.5a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87V10a1.7 1.7 0 0 0 1.55 1H19.5a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1Z"/>',
  users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="8.5" r="2.6"/><path d="M15.5 14.2c2.6.4 4.5 2.5 4.5 5.8"/>',
  leaf:'<path d="M5 20c-1-6 2-14 14-15 0 11-8 14-14 15Z"/><path d="M6 19c3-4 6-7 12-13"/>',
  warning:'<path d="M12 3.5 21 19H3Z"/><line x1="12" y1="10" x2="12" y2="14.5"/><circle cx="12" cy="17" r="0.9" fill="currentColor" stroke="none"/>',
  trend:'<polyline points="3 17 9 10 13 13 21 4"/><polyline points="15 4 21 4 21 10"/>',
  crops2:'<path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6"/>',
  arrowRight:'<line x1="4" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/>',
  camera:'<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1-2h7l1 2h2A1.5 1.5 0 0 1 20 8.5v9A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5Z"/><circle cx="12" cy="12.5" r="3.4"/>',
  upload:'<path d="M12 16V4"/><polyline points="7 9 12 4 17 9"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  check:'<polyline points="4 12.5 9.5 18 20 6"/>',
  plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  trash:'<polyline points="4 7 20 7"/><path d="M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13"/><path d="M9.5 7V4.5A1.5 1.5 0 0 1 11 3h2a1.5 1.5 0 0 1 1.5 1.5V7"/>',
  edit:'<path d="M4 20l.9-3.6L16 5.3a1.5 1.5 0 0 1 2.1 0l.6.6a1.5 1.5 0 0 1 0 2.1L7.6 19.1 4 20Z"/>',
  x:'<line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/>',
  send:'<line x1="21" y1="3" x2="10.5" y2="13.5"/><polygon points="21 3 14 21 10.5 13.5 3 10 21 3"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><line x1="15.3" y1="15.3" x2="20.5" y2="20.5"/>',
  view:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.6"/>',
  download:'<path d="M12 4v11"/><polyline points="7 11 12 16 17 11"/><path d="M4 18v1.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V18"/>',
  refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.6"/><polyline points="20 5 20 11 14 11"/>',
  droplet:'<path d="M12 3s6 6.7 6 11a6 6 0 1 1-12 0c0-4.3 6-11 6-11Z"/>',
  activity:'<circle cx="12" cy="12" r="9"/><polyline points="7.5 12 10 12 11.2 9 13 15 14.3 12 16.5 12"/>',
  badge:'<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.8 7 21l5-2.5 5 2.5-1.5-7.2"/>',
  logo:'<path d="M12 3c4 0 8 3 8 9-6 0-9-3-9-3s1 5 5 6c-1.5 1.5-4 2.5-4 2.5C7 17.5 4 13 4 9c0-3.3 3.6-6 8-6Z"/>'
};

function icon(name, size=18, cls='icon'){
  return `<svg class="${cls}" style="width:${size}px;height:${size}px" viewBox="0 0 24 24">${ICONS[name]||''}</svg>`;
}

/* =========================================================
   DATA LAYER — localStorage backed store
   ========================================================= */

const LS_KEY = 'hiraya_demo_v1';
const AUTH_ACCOUNTS = {
  HIRAYA001:{
    passwordKey:'hiraya_password_HIRAYA001',
    defaultPassword:'admin123',
    role:'admin',
    name:'Administrator'
  },
  HIRAYA002:{
    passwordKey:'hiraya_password_HIRAYA002',
    defaultPassword:'ergo123',
    role:'ergonomist',
    name:'Ergonomist'
  }
};
const CROPS = ['Tomato','Rice','Corn','Potato','Pepper','Cucumber'];

function getAccountPassword(account){
  return localStorage.getItem(account.passwordKey) || account.defaultPassword;
}

const DISEASES = {
  Tomato:  [{name:'Early Blight',w:3},{name:'Late Blight',w:2},{name:'Leaf Mold',w:1},{name:'Bacterial Spot',w:2},{name:'Healthy',w:3}],
  Rice:    [{name:'Rice Blast',w:3},{name:'Bacterial Leaf Blight',w:2},{name:'Brown Spot',w:2},{name:'Healthy',w:3}],
  Corn:    [{name:'Northern Leaf Blight',w:3},{name:'Common Rust',w:2},{name:'Gray Leaf Spot',w:1},{name:'Healthy',w:3}],
  Potato:  [{name:'Late Blight',w:3},{name:'Early Blight',w:2},{name:'Healthy',w:3}],
  Pepper:  [{name:'Bacterial Spot',w:2},{name:'Anthracnose',w:2},{name:'Healthy',w:3}],
  Cucumber:[{name:'Downy Mildew',w:2},{name:'Powdery Mildew',w:2},{name:'Healthy',w:3}]
};

const TREATMENTS = {
  'Early Blight':{treatment:'Apply chlorothalonil-based fungicide every 7–10 days. Remove and destroy infected lower leaves.',prevention:'Avoid overhead watering. Rotate crops. Use disease-free seeds. Keep plants well spaced.'},
  'Late Blight':{treatment:'Apply copper-based or mancozeb fungicide immediately. Remove and destroy infected plants.',prevention:'Improve airflow, avoid wet foliage overnight, plant resistant varieties.'},
  'Leaf Mold':{treatment:'Reduce humidity, apply sulfur-based fungicide, prune for airflow.',prevention:'Ventilate greenhouses, avoid leaf wetness, space plants generously.'},
  'Bacterial Spot':{treatment:'Apply copper-based bactericide. Remove infected foliage promptly.',prevention:'Use certified seeds, avoid working in wet fields, rotate crops.'},
  'Bacterial Leaf Blight':{treatment:'Apply copper oxychloride spray. Drain excess field water.',prevention:'Use resistant varieties, balanced nitrogen, clean irrigation water.'},
  'Rice Blast':{treatment:'Apply tricyclazole or isoprothiolane fungicide at early signs.',prevention:'Avoid excess nitrogen, maintain shallow flooding, use resistant seed.'},
  'Brown Spot':{treatment:'Apply mancozeb fungicide, correct potassium deficiency.',prevention:'Balanced fertilization and healthy seed stock.'},
  'Northern Leaf Blight':{treatment:'Apply strobilurin fungicide, remove crop debris after harvest.',prevention:'Rotate with non-host crops, plant resistant hybrids.'},
  'Common Rust':{treatment:'Apply triazole fungicide when pustules appear.',prevention:'Plant resistant hybrids, monitor early season fields.'},
  'Gray Leaf Spot':{treatment:'Apply strobilurin-triazole mix fungicide.',prevention:'Till residue under, rotate crops, avoid dense planting.'},
  'Anthracnose':{treatment:'Apply copper-based fungicide, remove infected fruit.',prevention:'Avoid overhead irrigation, mulch soil, rotate crops.'},
  'Downy Mildew':{treatment:'Apply fixed copper or mandipropamid fungicide.',prevention:'Improve airflow, drip irrigation, resistant varieties.'},
  'Powdery Mildew':{treatment:'Apply sulfur or potassium bicarbonate spray.',prevention:'Avoid crowding, ensure sun exposure, resistant cultivars.'},
  'Healthy':{treatment:'No treatment required. Continue standard care.',prevention:'Maintain regular monitoring, balanced watering, and good field hygiene.'}
};

const CROP_ICON_MAP = {
  Tomato:'leaf',
  Rice:'leaf',
  Corn:'leaf',
  Potato:'leaf',
  Pepper:'leaf',
  Cucumber:'leaf'
};

const DEFAULT_LOGO = 'logo.jpg';

function defaultState(){
  const now = Date.now();
  const day = 86400000;
  const seedDetections = [];

  const sample = [
    ['Tomato','Early Blight','Moderate',27.4,94.6,0],
    ['Rice','Rice Blast','Severe',45.1,92.3,0],
    ['Corn','Northern Leaf Blight','Moderate',21.6,91.0,1],
    ['Potato','Late Blight','Severe',48.3,93.1,1],
    ['Pepper','Anthracnose','Mild',16.2,89.5,2],
    ['Cucumber','Downy Mildew','Mild',12.8,88.2,3],
    ['Tomato','Healthy','Healthy',0,97.2,4],
    ['Corn','Common Rust','Mild',14.4,90.7,5]
  ];

  sample.forEach((s,i)=>{
    seedDetections.push({
      id:'d'+(now-i),
      crop:s[0],
      disease:s[1],
      severity:s[2],
      affected:s[3],
      confidence:s[4],
      date:now-(s[5]*day)-(i*3600000),
      image:null,
      treatment:(TREATMENTS[s[1]]||{}).treatment||'',
      prevention:(TREATMENTS[s[1]]||{}).prevention||''
    });
  });

  return {
    logo:null,
    theme:'light',
    detections:seedDetections,
    crops:CROPS.map((c,i)=>({id:'c'+i,name:c,active:true})),
    users:[
      {id:'u1',name:'Admin',email:'admin@hiraya.local',role:'Administrator',status:'Active'},
      {id:'u2',name:'Juan Dela Cruz',email:'juan@hiraya.local',role:'Field Technician',status:'Active'},
      {id:'u3',name:'Maria Santos',email:'maria@hiraya.local',role:'Agronomist',status:'Invited'}
    ],
    knowledge:Object.keys(TREATMENTS)
      .filter(k=>k!=='Healthy')
      .map((k,i)=>({
        id:'k'+i,
        disease:k,
        crop:Object.keys(DISEASES).find(c=>DISEASES[c].some(d=>d.name===k))||'General',
        summary:TREATMENTS[k].treatment
      })),
    chat:[{from:'bot',text:"Hi! I'm AgriBot. How can I help you today?",time:now}]
  };
}

function loadState(){
  try{
    const raw = localStorage.getItem(LS_KEY);
    if(!raw){
      const s=defaultState();
      saveState(s);
      return s;
    }
    return JSON.parse(raw);
  }catch(e){
    const s=defaultState();
    saveState(s);
    return s;
  }
}

function saveState(s){
  try{
    localStorage.setItem(LS_KEY, JSON.stringify(s));
  }catch(e){
    toast('Storage full — could not save.');
  }
}

let STATE = loadState();

function persist(){
  saveState(STATE);
}

/* =========================================================
   UTIL
   ========================================================= */

function toast(msg){
  const t = document.getElementById('toast');
  if(!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(()=>t.classList.remove('show'), 2400);
}

function fmtDate(ts){
  return new Date(ts).toLocaleDateString('en-US',{
    month:'short',
    day:'numeric',
    year:'numeric'
  });
}

function fmtTime(ts){
  return new Date(ts).toLocaleTimeString('en-US',{
    hour:'numeric',
    minute:'2-digit'
  });
}

function severityClass(sev){
  if(sev==='Severe') return 'pill-severe';
  if(sev==='Moderate') return 'pill-moderate';
  if(sev==='Healthy') return 'pill-healthy';
  return 'pill-mild';
}

function severityFromAffected(a){
  if(a===0) return 'Healthy';
  if(a<15) return 'Mild';
  if(a<32) return 'Moderate';
  return 'Severe';
}

function weightedPick(list){
  const total = list.reduce((s,x)=>s+x.w,0);
  let r = Math.random()*total;
  for(const item of list){
    if(r<item.w) return item.name;
    r-=item.w;
  }
  return list[0].name;
}

function uid(p){
  return p+Math.random().toString(36).slice(2,9);
}

function initials(name){
  return name.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();
}

/* =========================================================
   NAVIGATION AND ROLE PERMISSIONS
   ========================================================= */

const NAV = [
  {id:'dashboard',label:'Dashboard',icon:'dashboard'},
  {id:'detection',label:'Detection',icon:'scan'},
  {id:'history',label:'History',icon:'history'},
  {id:'analytics',label:'Analytics',icon:'analytics'},
  {id:'reports',label:'Reports',icon:'reports',children:[
    {id:'reports-weekly',label:'Weekly Report'},
    {id:'reports-monthly',label:'Monthly Report'}
  ]},
  {id:'crops',label:'Crop Management',icon:'crop'},
  {id:'agribot',label:'AgriBot Assistant',icon:'bot',isNew:true},
  {id:'treatments',label:'Treatments',icon:'flask'},
  {id:'knowledge',label:'Knowledge Base',icon:'book'},
  {id:'settings',label:'Settings',icon:'settings'},
  {id:'usermgmt',label:'User Management',icon:'users'}
];

const TITLES = {
  dashboard:['Dashboard','Overview of crop disease detection across all monitored crops.'],
  detection:['Detection','Upload or scan a crop image to run AI disease detection.'],
  history:['History','Complete log of past detections.'],
  analytics:['Analytics','Trends and breakdowns across all monitored crops.'],
  'reports-weekly':['Weekly Report','Detection summary for the current week.'],
  'reports-monthly':['Monthly Report','Detection summary for the current month.'],
  crops:['Crop Management','Manage the crops monitored by the system.'],
  agribot:['AgriBot Assistant','Ask about diseases, treatments, and prevention.'],
  treatments:['Treatments','Reference guide for treating detected diseases.'],
  knowledge:['Knowledge Base','Articles and reference material on crop diseases.'],
  settings:['Settings','System preferences, branding, and appearance.'],
  usermgmt:['User Management','Manage administrator and staff accounts.']
};

let ROUTE = 'dashboard';

let CURRENT_ROLE = sessionStorage.getItem('hirayaRole') || 'admin';
let CURRENT_USER = sessionStorage.getItem('hirayaUser') || 'Administrator';

const ROLE_ROUTES = {
  admin:NAV.flatMap(item=>item.children?item.children.map(c=>c.id):[item.id]),
  ergonomist:['detection','history','treatments','knowledge']
};

function canAccessRoute(route){
  return (ROLE_ROUTES[CURRENT_ROLE] || ROLE_ROUTES.admin).includes(route);
}

function applyUserRole(role){
  CURRENT_ROLE = role === 'ergonomist' ? 'ergonomist' : 'admin';
  CURRENT_USER = sessionStorage.getItem('hirayaUser') ||
    (CURRENT_ROLE === 'admin' ? 'Administrator' : 'Ergonomist');

  sessionStorage.setItem('hirayaRole', CURRENT_ROLE);

  const nameEl = document.querySelector('.u-name, .user-name');
  const roleEl = document.querySelector('.u-role, .user-role');
  const avatarEl = document.querySelector('.avatar, .user-avatar');

  if(nameEl) nameEl.textContent = CURRENT_USER;
  if(roleEl) roleEl.textContent = CURRENT_ROLE === 'admin' ? 'Administrator' : 'Ergonomist';
  if(avatarEl) avatarEl.textContent = initials(CURRENT_USER);

  go(CURRENT_ROLE === 'admin' ? 'dashboard' : 'history');
}

function renderNav(){
  const wrap = document.getElementById('navScroll');
  let html = '<div class="nav-group-label">MAIN</div>';

  NAV.forEach(item=>{
    const children = item.children || [];
    const visibleChildren = children.filter(c=>canAccessRoute(c.id));
    const visible = item.children
      ? visibleChildren.length > 0
      : canAccessRoute(item.id);

    if(!visible) return;

    const active = ROUTE===item.id || visibleChildren.some(c=>c.id===ROUTE);

    html += `<div class="nav-item ${active&&!item.children?'active':''}" data-route="${item.id}">
      ${icon(item.icon,18)}<span>${item.label}</span>
      ${item.isNew?'<span class="badge-new">NEW</span>':''}
    </div>`;

    if(item.children){
      html += '<div class="nav-sub">';
      visibleChildren.forEach(c=>{
        html += `<div class="nav-item ${ROUTE===c.id?'active':''}" data-route="${c.id}">
          <span style="width:18px"></span><span>${c.label}</span>
        </div>`;
      });
      html += '</div>';
    }
  });

  wrap.innerHTML = html;

  wrap.querySelectorAll('[data-route]').forEach(el=>{
    el.addEventListener('click',()=>{
      go(el.getAttribute('data-route'));
    });
  });
}

function go(route){
  if(!canAccessRoute(route)){
    toast('Access denied. You do not have permission.');
    return;
  }

  ROUTE = route;
  closeSidebar();

  const [t,s] = TITLES[route] || ['HIRAYA',''];

  document.getElementById('pageTitle').textContent = t;
  document.getElementById('pageSub').textContent = s;

  renderNav();
  renderView();

  document.getElementById('view').scrollTop = 0;
  window.scrollTo(0,0);
}

function openSidebar(){
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('scrim').classList.add('show');
}

function closeSidebar(){
  if(window.innerWidth<900){
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('scrim').classList.remove('show');
  }
}

/* =========================================================
   BRAND / LOGO / THEME
   ========================================================= */

function renderBrandLogo(){
  const el = document.getElementById('brandLogo');
  el.innerHTML = `<img src="${STATE.logo || DEFAULT_LOGO}" alt="Hiraya logo">`;
  el.style.color = '#dcefe1';
}

function applyTheme(){
  document.documentElement.setAttribute('data-theme',STATE.theme);
  document.getElementById('themeBtn').innerHTML =
    icon(STATE.theme==='dark'?'sun':'moon',18);
}


/* =========================================================
   VIEW: DASHBOARD
   ========================================================= */

function computeStats(){
  const dets = STATE.detections;
  const total = dets.length;
  const healthy = dets.filter(d=>d.severity==='Healthy').length;
  const diseased = total-healthy;
  const avgSeverity = total ? dets.reduce((s,d)=>s+d.affected,0)/total : 0;
  const cropsActive = STATE.crops.filter(c=>c.active).length;

  return {total,healthy,diseased,avgSeverity,cropsActive};
}

function cropBreakdown(){
  const counts = {};
  CROPS.forEach(c=>counts[c]=0);
  STATE.detections.forEach(d=>{
    counts[d.crop]=(counts[d.crop]||0)+1;
  });
  return counts;
}

const DONUT_COLORS = [
  '#1c6b3f','#2fa860','#c8790f',
  '#7a4fb5','#2264a8','#0f9e9e'
];

function renderDonut(counts){
  const total = Object.values(counts).reduce((a,b)=>a+b,0)||1;
  const entries = Object.entries(counts);
  const r=62,cx=90,cy=90,sw=24;
  const circ=2*Math.PI*r;
  let offset=0;
  let paths='';

  entries.forEach((e,i)=>{
    const frac=e[1]/total;
    const len=frac*circ;

    paths+=`<circle cx="${cx}" cy="${cy}" r="${r}"
      fill="none"
      stroke="${DONUT_COLORS[i%DONUT_COLORS.length]}"
      stroke-width="${sw}"
      stroke-dasharray="${len} ${circ-len}"
      stroke-dashoffset="${-offset}"
      transform="rotate(-90 ${cx} ${cy})"/>`;

    offset+=len;
  });

  const legend=entries.map((e,i)=>{
    const pct=Math.round(e[1]/total*100);

    return `<div class="legend-row">
      <div class="legend-k">
        <span class="legend-dot"
          style="background:${DONUT_COLORS[i%DONUT_COLORS.length]}"></span>
        ${e[0]}
      </div>
      <div>${e[1]} (${pct}%)</div>
    </div>`;
  }).join('');

  return `<div class="donut-wrap">
    <svg width="180" height="180" viewBox="0 0 180 180">
      ${paths}
      <text x="90" y="86" text-anchor="middle"
        font-family="Space Grotesk" font-size="24"
        font-weight="700" fill="var(--ink)">${total}</text>
      <text x="90" y="104" text-anchor="middle"
        font-family="Inter" font-size="10.5"
        fill="var(--ink-soft)">Total</text>
    </svg>
    <div class="legend">${legend}</div>
  </div>`;
}

function trendSVG(){
  const dets=[...STATE.detections].sort((a,b)=>a.date-b.date);
  const days=[];

  for(let i=6;i>=0;i--){
    const d=new Date();
    d.setDate(d.getDate()-i);
    d.setHours(0,0,0,0);
    days.push(d);
  }

  const counts=days.map(d=>{
    const next=new Date(d);
    next.setDate(next.getDate()+1);

    return dets.filter(x=>
      x.date>=d.getTime() && x.date<next.getTime()
    ).length;
  });

  const max=Math.max(1,...counts);
  const w=280,h=110,pad=10;
  const step=(w-pad*2)/(counts.length-1||1);

  const pts=counts.map((c,i)=>{
    const x=pad+i*step;
    const y=h-pad-(c/max)*(h-pad*2);
    return `${x},${y}`;
  }).join(' ');

  const dots=counts.map((c,i)=>{
    const x=pad+i*step;
    const y=h-pad-(c/max)*(h-pad*2);

    return `<circle cx="${x}" cy="${y}" r="3" fill="#1c6b3f"/>`;
  }).join('');

  const labels=days.map((d,i)=>{
    const x=pad+i*step;

    return `<text x="${x}" y="${h+14}" font-size="8.5"
      fill="var(--ink-soft)" text-anchor="middle"
      font-family="Inter">${d.toLocaleDateString('en-US',{weekday:'short'})}</text>`;
  }).join('');

  return `<svg width="100%" viewBox="0 0 ${w} ${h+22}"
    style="overflow:visible">
    <polyline points="${pts}" fill="none"
      stroke="#1c6b3f" stroke-width="2.2"
      stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}${labels}
  </svg>`;
}

function viewDashboard(){
  const st=computeStats();
  const latest=[...STATE.detections].sort((a,b)=>b.date-a.date)[0];
  const cb=cropBreakdown();
  const recent=[...STATE.detections]
    .sort((a,b)=>b.date-a.date).slice(0,5);

  document.getElementById('view').innerHTML=`
    <div class="stat-grid">
      ${statCard('leaf','Total Detections',st.total,
        '+'+Math.min(99,Math.round(st.total*1.2))+'% vs last week',
        'up','var(--brand-100)','var(--brand-700)')}

      ${statCard('leaf','Healthy Plants',st.healthy,
        (st.total?Math.round(st.healthy/st.total*100):0)+'% of total',
        'flat','var(--brand-100)','var(--brand-700)')}

      ${statCard('warning','Diseased Plants',st.diseased,
        (st.total?Math.round(st.diseased/st.total*100):0)+'% of total',
        'down','var(--rust-bg)','var(--rust)')}

      ${statCard('trend','Average Severity',
        st.avgSeverity.toFixed(1)+'%',
        'across all detections',
        'flat','var(--sky-bg)','var(--sky)')}

      ${statCard('crops2','Crops Monitored',st.cropsActive,
        'Active crops','flat','var(--amber-bg)','var(--amber)')}
    </div>

    <div class="two-col">
      <div>
        <div class="card">
          <div class="card-head"><h3>Latest Detection</h3></div>
          <div class="card-body">
            ${latest ? `
              <div class="detect-image">
                <div class="tag">${fmtDate(latest.date)}, ${fmtTime(latest.date)}</div>
                ${latest.image
                  ? `<img src="${latest.image}">`
                  : `<div class="detect-empty">
                      ${icon('leaf',26)}
                      <span>No image captured for this record</span>
                    </div>`}
              </div>

              <div style="margin-top:14px">
                <span class="pill ${severityClass(latest.severity)}">
                  ${latest.crop}
                </span>

                <div style="font-size:12px;color:var(--ink-soft);margin-top:10px">
                  Disease Detected
                </div>

                <h2 style="font-size:21px;margin:2px 0 10px;
                  color:${latest.severity==='Healthy'?'var(--brand-700)':'var(--rust)'}">
                  ${latest.disease}
                </h2>

                <div class="kv-row">
                  <div class="k">${icon('badge',15)} Confidence Score</div>
                  <div class="v" style="color:var(--brand-700)">
                    ${latest.confidence}%
                  </div>
                </div>

                <div class="kv-row">
                  <div class="k">${icon('activity',15)} Affected Area</div>
                  <div class="v">${latest.affected}%</div>
                </div>

                <div class="kv-row">
                  <div class="k">${icon('warning',15)} Severity Level</div>
                  <div class="v">
                    <span class="pill ${severityClass(latest.severity)}">
                      ${latest.severity}
                    </span>
                  </div>
                </div>
              </div>

              <div class="split" style="margin-top:14px">
                <div class="info-box">
                  <strong>Recommended Treatment</strong>
                  ${latest.treatment}
                </div>
                <div class="info-box">
                  <strong>Prevention Tips</strong>
                  ${latest.prevention}
                </div>
              </div>
            ` : emptyState(
              'No detections yet',
              'Run your first scan from the Detection page.',
              'detection'
            )}
          </div>
        </div>
      </div>

      <div>
        <div class="card">
          <div class="card-head"><h3>Detections by Crop</h3></div>
          <div class="card-body">
            ${renderDonut(cb)}
            <button class="btn btn-soft btn-block"
              style="margin-top:14px" data-goto="analytics">
              View Full Report ${icon('arrowRight',15)}
            </button>
          </div>
        </div>

        <div class="card">
          <div class="card-head"><h3>Detection Trend (7 Days)</h3></div>
          <div class="card-body">${trendSVG()}</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-head">
        <h3>Recent Detections</h3>
        <button class="btn btn-ghost btn-sm" data-goto="history">
          View all
        </button>
      </div>
      <div class="card-body pad0">${detectionTable(recent)}</div>
    </div>
  `;

  wireCommon();
}

function statCard(iconName,label,value,delta,dir,bg,fg){
  return `<div class="stat-card">
    <div class="stat-top">
      <div class="stat-ic" style="background:${bg};color:${fg}">
        ${icon(iconName,17)}
      </div>
      <div class="stat-label">${label}</div>
    </div>
    <div class="stat-value">${value}</div>
    <div class="stat-delta ${dir}">${delta}</div>
  </div>`;
}

function emptyState(title,sub,gotoRoute){
  return `<div style="text-align:center;padding:30px 10px">
    <div style="width:44px;height:44px;border-radius:12px;
      background:var(--surface-2);display:flex;
      align-items:center;justify-content:center;
      margin:0 auto 12px;color:var(--ink-soft)">
      ${icon('scan',22)}
    </div>
    <div style="font-weight:700;font-size:14px;margin-bottom:4px">
      ${title}
    </div>
    <div style="font-size:12.5px;color:var(--ink-soft);margin-bottom:14px">
      ${sub}
    </div>
    <button class="btn btn-primary btn-sm" data-goto="${gotoRoute}">
      Go to Detection
    </button>
  </div>`;
}

function detectionTable(list){
  if(!list.length){
    return `<div class="row-empty">No detections recorded yet.</div>`;
  }

  const rows=list.map(d=>`
    <tr>
      <td>
        ${d.image
          ? `<img class="thumb" src="${d.image}">`
          : `<div class="thumb" style="display:flex;align-items:center;
              justify-content:center;color:var(--ink-soft)">
              ${icon('leaf',15)}
            </div>`}
      </td>
      <td>${d.crop}</td>
      <td>${d.disease}</td>
      <td><span class="pill ${severityClass(d.severity)}">${d.severity}</span></td>
      <td>${d.affected}%</td>
      <td>${d.confidence}%</td>
      <td>${fmtDate(d.date)}<br>
        <span style="color:var(--ink-soft)">${fmtTime(d.date)}</span>
      </td>
    </tr>
  `).join('');

  return `<div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Image</th><th>Crop</th><th>Disease</th>
          <th>Severity</th><th>Affected</th>
          <th>Confidence</th><th>Date &amp; Time</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  </div>`;
}

/* =========================================================
   VIEW: DETECTION
   ========================================================= */

let PENDING_IMAGE=null;

function viewDetection(){
  document.getElementById('view').innerHTML=`
    <div class="two-col">
      <div class="card">
        <div class="card-head"><h3>Upload Image to Scan</h3></div>
        <div class="card-body">
          <div class="form-row">
            <label class="field-label">Crop type</label>
            <select id="detCrop">
              ${CROPS.map(c=>`<option value="${c}">${c}</option>`).join('')}
            </select>
          </div>

          <div class="form-row">
            <label class="field-label">Plant image</label>
            <input type="file" id="detFile" accept="image/*" style="display:none">

            <div class="upload-zone" id="detDrop">
              ${icon('upload',24)}
              <div class="u-title">Tap to choose a plant image</div>
              <div class="u-sub">JPG or PNG, leaf close-up recommended</div>
            </div>
          </div>

          <div id="detPreviewWrap" style="display:none;margin-bottom:14px">
            <div class="detect-image" id="detPreview"></div>
          </div>

          <button class="btn btn-primary btn-block" id="runScanBtn" disabled>
            ${icon('scan',17)} Run AI Detection
          </button>
        </div>
      </div>

      <div class="card">
        <div class="card-head"><h3>Result</h3></div>
        <div class="card-body" id="scanResult">
          <div class="detect-empty" style="height:220px;display:flex">
            ${icon('scan',26)}
            <span>Upload and scan an image to see AI results here.</span>
          </div>
        </div>
      </div>
    </div>
  `;

  const fileInput=document.getElementById('detFile');
  const drop=document.getElementById('detDrop');
  const runBtn=document.getElementById('runScanBtn');

  drop.addEventListener('click',()=>fileInput.click());

  fileInput.addEventListener('change',e=>{
    const f=e.target.files[0];
    if(!f) return;

    const reader=new FileReader();

    reader.onload=ev=>{
      resizeImage(ev.target.result,480,dataUrl=>{
        PENDING_IMAGE=dataUrl;

        document.getElementById('detPreviewWrap').style.display='block';
        document.getElementById('detPreview').innerHTML=
          `<img src="${dataUrl}"><div class="tag">Ready to scan</div>`;

        runBtn.disabled=false;
      });
    };

    reader.readAsDataURL(f);
  });

  runBtn.addEventListener('click',()=>{
    const crop=document.getElementById('detCrop').value;

    runBtn.disabled=true;
    runBtn.innerHTML=`${icon('refresh',17)} Analyzing image...`;

    document.getElementById('scanResult').innerHTML=`
      <div class="detect-empty" style="height:220px;display:flex">
        ${icon('refresh',26)}
        <span>Running detection model — please wait...</span>
      </div>
    `;

    setTimeout(()=>{
      const disease=weightedPick(DISEASES[crop]);
      const t=TREATMENTS[disease];
      const affected=disease==='Healthy'
        ? 0
        : +(Math.random()*45+6).toFixed(1);

      const severity=severityFromAffected(affected);
      const confidence=+(Math.random()*13+86).toFixed(1);

      const record={
        id:uid('d'),
        crop,
        disease,
        severity,
        affected,
        confidence,
        date:Date.now(),
        image:PENDING_IMAGE,
        treatment:t.treatment,
        prevention:t.prevention
      };

      STATE.detections.unshift(record);
      persist();

      document.getElementById('scanResult').innerHTML=`
        <span class="pill ${severityClass(severity)}">${crop}</span>

        <div style="font-size:12px;color:var(--ink-soft);margin-top:10px">
          Disease Detected
        </div>

        <h2 style="font-size:21px;margin:2px 0 10px;
          color:${severity==='Healthy'?'var(--brand-700)':'var(--rust)'}">
          ${disease}
        </h2>

        <div class="kv-row">
          <div class="k">${icon('badge',15)} Confidence Score</div>
          <div class="v" style="color:var(--brand-700)">${confidence}%</div>
        </div>

        <div class="kv-row">
          <div class="k">${icon('activity',15)} Affected Area</div>
          <div class="v">${affected}%</div>
        </div>

        <div class="kv-row">
          <div class="k">${icon('warning',15)} Severity Level</div>
          <div class="v">
            <span class="pill ${severityClass(severity)}">${severity}</span>
          </div>
        </div>

        <div class="kv-row">
          <div class="k">${icon('history',15)} Processing Time</div>
          <div class="v">${(Math.random()*0.3+0.08).toFixed(2)} sec</div>
        </div>

        <div class="split" style="margin-top:14px">
          <div class="info-box">
            <strong>Recommended Treatment</strong>${t.treatment}
          </div>
          <div class="info-box">
            <strong>Prevention Tips</strong>${t.prevention}
          </div>
        </div>

        <button class="btn btn-ghost btn-block"
          style="margin-top:14px" data-goto="history">
          ${icon('history',16)} View in History
        </button>
      `;

      runBtn.disabled=false;
      runBtn.innerHTML=`${icon('scan',17)} Run AI Detection`;

      toast('Detection saved to history');
      wireCommon();

    },950);
  });

  wireCommon();
}

function resizeImage(dataUrl,maxW,cb){
  const img=new Image();

  img.onload=()=>{
    const scale=Math.min(1,maxW/img.width);
    const w=Math.round(img.width*scale);
    const h=Math.round(img.height*scale);

    const canvas=document.createElement('canvas');
    canvas.width=w;
    canvas.height=h;

    canvas.getContext('2d').drawImage(img,0,0,w,h);
    cb(canvas.toDataURL('image/jpeg',0.82));
  };

  img.src=dataUrl;
}

/* =========================================================
   VIEW: HISTORY
   ========================================================= */

let HIST_FILTER='All';

function viewHistory(){
  const list=[...STATE.detections]
    .sort((a,b)=>b.date-a.date)
    .filter(d=>HIST_FILTER==='All'||d.crop===HIST_FILTER);

  document.getElementById('view').innerHTML=`
    <div class="card">
      <div class="card-head" style="flex-wrap:wrap">
        <h3>Detection History (${list.length})</h3>

        <div style="display:flex;gap:8px;align-items:center">
          <select id="histFilter" style="width:auto">
            <option ${HIST_FILTER==='All'?'selected':''}>All</option>
            ${CROPS.map(c=>`
              <option ${HIST_FILTER===c?'selected':''}>${c}</option>
            `).join('')}
          </select>

          ${CURRENT_ROLE==='admin' ? `
            <button class="btn btn-danger btn-sm" id="clearHistBtn">
              ${icon('trash',14)} Clear
            </button>
          ` : ''}
        </div>
      </div>

      <div class="card-body pad0">${detectionTable(list)}</div>
    </div>
  `;

  document.getElementById('histFilter').addEventListener('change',e=>{
    HIST_FILTER=e.target.value;
    viewHistory();
  });

  const clearButton=document.getElementById('clearHistBtn');

  if(clearButton && CURRENT_ROLE==='admin'){
    clearButton.addEventListener('click',()=>{
      if(confirm('Remove all detection history? This cannot be undone.')){
        STATE.detections=[];
        persist();
        viewHistory();
        toast('History cleared');
      }
    });
  }

  wireCommon();
}

/* =========================================================
   VIEW: ANALYTICS
   ========================================================= */

function viewAnalytics(){
  const st=computeStats();
  const cb=cropBreakdown();

  const sevCounts={
    Mild:0,
    Moderate:0,
    Severe:0,
    Healthy:0
  };

  STATE.detections.forEach(d=>{
    sevCounts[d.severity]=(sevCounts[d.severity]||0)+1;
  });

  const maxSev=Math.max(1,...Object.values(sevCounts));

  const bars=Object.entries(sevCounts).map(([k,v])=>`
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
      <div style="width:70px;font-size:12px;color:var(--ink-soft)">${k}</div>

      <div style="flex:1;background:var(--surface-2);
        border-radius:6px;height:12px;overflow:hidden">
        <div style="width:${v/maxSev*100}%;height:100%;
          background:${k==='Severe'?'var(--rust)':
          k==='Moderate'?'var(--amber)':
          k==='Healthy'?'var(--brand-600)':'var(--sky)'}">
        </div>
      </div>

      <div style="width:26px;text-align:right;font-size:12px;font-weight:700">
        ${v}
      </div>
    </div>
  `).join('');

  document.getElementById('view').innerHTML=`
    <div class="stat-grid">
      ${statCard('leaf','Total Scans',st.total,'All time',
        'flat','var(--brand-100)','var(--brand-700)')}

      ${statCard('trend','Avg. Affected Area',st.avgSeverity.toFixed(1)+'%',
        'Across all crops','flat','var(--sky-bg)','var(--sky)')}

      ${statCard('warning','Diseased Rate',
        (st.total?Math.round(st.diseased/st.total*100):0)+'%',
        'Of total detections','down','var(--rust-bg)','var(--rust)')}

      ${statCard('crops2','Crops Monitored',st.cropsActive,
        'Active','flat','var(--amber-bg)','var(--amber)')}
    </div>

    <div class="two-col">
      <div class="card">
        <div class="card-head"><h3>Detections by Crop</h3></div>
        <div class="card-body">${renderDonut(cb)}</div>
      </div>

      <div>
        <div class="card">
          <div class="card-head"><h3>Severity Breakdown</h3></div>
          <div class="card-body">${bars}</div>
        </div>

        <div class="card">
          <div class="card-head"><h3>7-Day Trend</h3></div>
          <div class="card-body">${trendSVG()}</div>
        </div>
      </div>
    </div>
  `;

  wireCommon();
}

/* =========================================================
   VIEW: REPORTS
   ========================================================= */

function viewReports(range){
  const now=Date.now();
  const span=range==='monthly'?30*86400000:7*86400000;

  const list=STATE.detections.filter(d=>now-d.date<=span);
  const healthy=list.filter(d=>d.severity==='Healthy').length;
  const diseased=list.length-healthy;

  const byCrop={};
  list.forEach(d=>byCrop[d.crop]=(byCrop[d.crop]||0)+1);

  const topCrop=Object.entries(byCrop).sort((a,b)=>b[1]-a[1])[0];

  const byDisease={};
  list.forEach(d=>{
    if(d.severity!=='Healthy'){
      byDisease[d.disease]=(byDisease[d.disease]||0)+1;
    }
  });

  const topDisease=Object.entries(byDisease).sort((a,b)=>b[1]-a[1])[0];

  document.getElementById('view').innerHTML=`
    <div class="tabs" style="margin-bottom:14px;max-width:280px">
      <div class="tab ${range==='weekly'?'active':''}" data-goto="reports-weekly">Weekly</div>
      <div class="tab ${range==='monthly'?'active':''}" data-goto="reports-monthly">Monthly</div>
    </div>

    <div class="stat-grid">
      ${statCard('leaf','Detections',list.length,
        range==='monthly'?'Last 30 days':'Last 7 days',
        'flat','var(--brand-100)','var(--brand-700)')}

      ${statCard('leaf','Healthy',healthy,
        (list.length?Math.round(healthy/list.length*100):0)+'%',
        'up','var(--brand-100)','var(--brand-700)')}

      ${statCard('warning','Diseased',diseased,
        (list.length?Math.round(diseased/list.length*100):0)+'%',
        'down','var(--rust-bg)','var(--rust)')}

      ${statCard('crop','Top Crop',topCrop?topCrop[0]:'—',
        topCrop?topCrop[1]+' detections':'No data',
        'flat','var(--amber-bg)','var(--amber)')}
    </div>

    <div class="card">
      <div class="card-head">
        <h3>${range==='monthly'?'Monthly':'Weekly'} Summary</h3>
      </div>

      <div class="card-body">
        <div class="info-box">
          <strong>Summary</strong>

          During this period, the system logged ${list.length}
          detection${list.length===1?'':'s'} across
          ${Object.keys(byCrop).length}
          crop type${Object.keys(byCrop).length===1?'':'s'}.

          ${topDisease
            ? `The most frequently detected disease was
              <b style="color:var(--ink)">${topDisease[0]}</b>
              (${topDisease[1]} case${topDisease[1]===1?'':'s'}).`
            : 'No disease cases were recorded in this period.'}

          ${topCrop
            ? `<b style="color:var(--ink)">${topCrop[0]}</b>
              had the highest number of scans.`
            : ''}
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h3>Detections in Period</h3></div>
      <div class="card-body pad0">
        ${detectionTable([...list].sort((a,b)=>b.date-a.date))}
      </div>
    </div>
  `;

  wireCommon();
}


/* =========================================================
   VIEW: CROPS
   ========================================================= */
function viewCrops(){
  const counts = {};
  STATE.logs.forEach(l=>{
    counts[l.crop] = (counts[l.crop] || 0) + 1;
  });

  const rows = STATE.crops.map(c=>`
    <div class="card" style="margin-bottom:10px">
      <div class="card-body" style="display:flex;align-items:center;gap:12px;padding:14px 16px">
        <div class="stat-ic" style="background:var(--brand-100);color:var(--brand-700)">
          ${icon('leaf',18)}
        </div>
        <div style="flex:1">
          <div style="font-weight:700;font-size:14px">${c.name}</div>
          <div style="font-size:12px;color:var(--ink-soft)">
            ${counts[c.name]||0} detections logged
          </div>
        </div>
        <span class="pill ${c.active?'pill-healthy':'pill-severe'}">
          ${c.active?'Active':'Inactive'}
        </span>
        <button class="btn btn-ghost btn-sm" data-toggle-crop="${c.id}">
          ${c.active?'Disable':'Enable'}
        </button>
      </div>
    </div>
  `).join('');

  document.getElementById('view').innerHTML = `
    <div class="card">
      <div class="card-head"><h3>Add Crop</h3></div>
      <div class="card-body" style="display:flex;gap:10px;flex-wrap:wrap">
        <input type="text" id="newCropName"
          placeholder="Crop name (e.g. Eggplant)"
          style="flex:1;min-width:160px">
        <button class="btn btn-primary" id="addCropBtn">
          ${icon('plus',16)} Add Crop
        </button>
      </div>
    </div>
    <div>${rows}</div>
  `;

  document.getElementById('addCropBtn').addEventListener('click', ()=>{
    const inp = document.getElementById('newCropName');
    const name = inp.value.trim();

    if(!name) return toast('Enter a crop name first');

    STATE.crops.push({
      id:uid('c'),
      name,
      active:true
    });

    persist();
    viewCrops();
    toast('Crop added');
  });

  document.querySelectorAll('[data-toggle-crop]').forEach(b=>{
    b.addEventListener('click', ()=>{
      const c = STATE.crops.find(
        x=>x.id===b.getAttribute('data-toggle-crop')
      );

      if(!c) return;

      c.active = !c.active;
      persist();
      viewCrops();
    });
  });

  wireCommon();
}


/* =========================================================
   VIEW: AGRIBOT
   ========================================================= */

const BOT_SUGGESTIONS = [
  'Treatment for Early Blight',
  'Healing Process',
  'Prevention Tips',
  'Causes',
  'Signs of Improvement',
  'Other Questions'
];

function botReply(text){
  const lower = text.toLowerCase();

  const disease = Object.keys(TREATMENTS).find(
    d=>lower.includes(d.toLowerCase())
  );

  if(disease){
    const t = TREATMENTS[disease];

    if(lower.includes('prevent')){
      return `To prevent ${disease}:<ul>
        <li>${t.prevention.replace(/\. /g,'</li><li>')}</li>
      </ul>`;
    }

    return `For ${disease} in your crop, you can:<ul>
      <li>${t.treatment.replace(/\. /g,'</li><li>')}</li>
    </ul>`;
  }

  if(lower.includes('prevent')){
    return 'General prevention: rotate crops, avoid overhead watering, use disease-free seed, and keep plants well spaced for airflow.';
  }

  if(lower.includes('cause')){
    return 'Most crop diseases spread through fungal spores, bacteria, or excess moisture on leaves, often worsened by poor airflow and overcrowded planting.';
  }

  if(lower.includes('sign') || lower.includes('improve')){
    return 'Signs of improvement include new healthy growth, reduced leaf spotting, and no new lesions appearing after treatment begins.';
  }

  if(lower.includes('heal')){
    return 'Healing typically takes 1-3 weeks after treatment starts. Continue monitoring affected leaves and keep applying treatment on schedule.';
  }

  return 'I can help with treatments, prevention tips, causes, and signs of improvement. Try asking about a specific disease, like "What is the cure for Early Blight in tomato?"';
}


function viewAgribot(){
  document.getElementById('view').innerHTML = `
    <div class="card">
      <div class="card-head">
        <h3>AgriBot Assistant</h3>
        <span class="pill pill-healthy">Online</span>
      </div>

      <div class="chat-shell">
        <div class="chat-log" id="chatLog"></div>

        <div class="chat-suggest">
          ${BOT_SUGGESTIONS.map(s=>`
            <span class="chip" data-ask="${s}">${s}</span>
          `).join('')}
        </div>

        <div class="chat-input-row">
          <input type="text" id="chatInput"
            placeholder="Ask AgriBot...">

          <button class="btn btn-primary" id="chatSend">
            ${icon('send',16)}
          </button>
        </div>
      </div>
    </div>
  `;

  renderChatLog();

  document.getElementById('chatSend')
    .addEventListener('click', sendChat);

  document.getElementById('chatInput')
    .addEventListener('keydown', e=>{
      if(e.key==='Enter') sendChat();
    });

  document.querySelectorAll('[data-ask]').forEach(c=>{
    c.addEventListener('click', ()=>{
      document.getElementById('chatInput').value =
        c.getAttribute('data-ask')+' for tomato';

      sendChat();
    });
  });

  wireCommon();
}


function renderChatLog(){
  const log = document.getElementById('chatLog');

  log.innerHTML = STATE.chat.map(m=>{
    if(m.from==='bot'){
      return `
        <div class="bot-row">
          <div class="bot-av">${icon('bot',14)}</div>
          <div>
            <div class="msg msg-bot">
              ${m.text}
              <div class="msg-time">${fmtTime(m.time)}</div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="msg msg-user">
        ${m.text}
        <div class="msg-time">${fmtTime(m.time)}</div>
      </div>
    `;
  }).join('');

  log.scrollTop = log.scrollHeight;
}


function sendChat(){
  const inp = document.getElementById('chatInput');
  const val = inp.value.trim();

  if(!val) return;

  STATE.chat.push({
    from:'user',
    text:escapeHtml(val),
    time:Date.now()
  });

  inp.value='';
  renderChatLog();

  setTimeout(()=>{
    STATE.chat.push({
      from:'bot',
      text:botReply(val),
      time:Date.now()
    });

    persist();
    renderChatLog();
  },500);
}


function escapeHtml(s){
  return s.replace(/[&<>"']/g, c=>({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#39;'
  }[c]));
}


/* =========================================================
   VIEW: TREATMENTS
   ========================================================= */

function viewTreatments(){
  const rows = Object.entries(TREATMENTS)
    .filter(([k])=>k!=='Healthy')
    .map(([disease,t])=>{
      const crop = Object.keys(DISEASES).find(
        c=>DISEASES[c].some(d=>d.name===disease)
      ) || 'Multiple crops';

      return `
        <div class="card">
          <div class="card-head">
            <h3>${disease}</h3>
            <span class="pill pill-moderate">${crop}</span>
          </div>

          <div class="card-body">
            <div class="split">
              <div class="info-box">
                <strong>Treatment</strong>
                ${t.treatment}
              </div>

              <div class="info-box">
                <strong>Prevention</strong>
                ${t.prevention}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

  document.getElementById('view').innerHTML = rows;

  wireCommon();
}


/* =========================================================
   VIEW: KNOWLEDGE BASE
   ========================================================= */

function viewKnowledge(){
  const cards = STATE.knowledge.map(k=>`
    <div class="card">
      <div class="card-head">
        <h3>${k.disease}</h3>
        <span class="pill pill-mild">${k.crop}</span>
      </div>

      <div class="card-body"
        style="font-size:13px;color:var(--ink-soft);line-height:1.6">
        ${k.summary}
      </div>
    </div>
  `).join('');

  document.getElementById('view').innerHTML = `
    <div class="card">
      <div class="card-body"
        style="display:flex;gap:8px;align-items:center">
        ${icon('search',16)}
        <input type="text" id="kbSearch"
          placeholder="Search articles...">
      </div>
    </div>

    <div id="kbGrid">${cards}</div>
  `;

  document.getElementById('kbSearch')
    .addEventListener('input', e=>{
      const q = e.target.value.toLowerCase();

      const filtered = STATE.knowledge.filter(k=>
        k.disease.toLowerCase().includes(q) ||
        k.crop.toLowerCase().includes(q)
      );

      document.getElementById('kbGrid').innerHTML =
        filtered.map(k=>`
          <div class="card">
            <div class="card-head">
              <h3>${k.disease}</h3>
              <span class="pill pill-mild">${k.crop}</span>
            </div>

            <div class="card-body"
              style="font-size:13px;color:var(--ink-soft);line-height:1.6">
              ${k.summary}
            </div>
          </div>
        `).join('') ||
        `<div class="row-empty">No articles match your search.</div>`;
    });

  wireCommon();
}


/* =========================================================
   VIEW: SETTINGS
   ========================================================= */

function viewSettings(){
  document.getElementById('view').innerHTML = `
    <div class="card">
      <div class="card-head"><h3>Brand Logo</h3></div>

      <div class="card-body">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px">
          <div class="brand-logo" id="settingsLogoPreview"
            style="width:60px;height:60px;padding:5px">
          </div>

          <div style="font-size:12px;color:var(--ink-soft)">
            This logo appears in the sidebar across the whole system.
          </div>
        </div>

        <input type="file" id="logoFile"
          accept="image/*" style="display:none">

        <div class="upload-zone" id="logoDrop">
          ${icon('upload',22)}
          <div class="u-title">Click to upload a new logo</div>
          <div class="u-sub">
            PNG with transparent background recommended, square image
          </div>
        </div>

        ${STATE.logo
          ? `<button class="btn btn-ghost btn-block"
              id="resetLogoBtn" style="margin-top:10px">
              ${icon('refresh',15)} Reset to default logo
             </button>`
          : `<div style="font-size:11.5px;color:var(--ink-soft);margin-top:8px">
              Currently using the default Hiraya logo.
             </div>`
        }
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h3>Change Password</h3></div>

      <div class="card-body">
        <p style="font-size:12px;color:var(--ink-soft);margin-bottom:14px">
          Update the sign-in password for the current account. Password changes are saved in this browser.
        </p>

        <form id="changePasswordForm">
          <div class="form-row">
            <label class="field-label" for="currentPassword">Current password</label>
            <input id="currentPassword" type="password"
              autocomplete="current-password" required>
          </div>

          <div class="form-row">
            <label class="field-label" for="newPassword">New password</label>
            <input id="newPassword" type="password"
              autocomplete="new-password" minlength="8" required>
          </div>

          <div class="form-row">
            <label class="field-label" for="confirmPassword">Confirm new password</label>
            <input id="confirmPassword" type="password"
              autocomplete="new-password" minlength="8" required>
          </div>

          <p id="passwordChangeMessage" role="status" aria-live="polite"
            style="font-size:12px;margin-bottom:12px"></p>

          <button class="btn btn-primary" type="submit">
            Update password
          </button>
        </form>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h3>Appearance</h3></div>

      <div class="card-body">
        <div class="tabs" style="max-width:280px">
          <div class="tab ${STATE.theme==='light'?'active':''}"
            id="themeLight">
            ${icon('sun',14)} Light
          </div>

          <div class="tab ${STATE.theme==='dark'?'active':''}"
            id="themeDark">
            ${icon('moon',14)} Dark
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h3>System Info</h3></div>

      <div class="card-body">
        <div class="kv-row">
          <div class="k">AI Model</div>
          <div class="v">YOLOv8</div>
        </div>

        <div class="kv-row">
          <div class="k">Robot Unit</div>
          <div class="v">RC-01 Connected</div>
        </div>

        <div class="kv-row">
          <div class="k">Camera Feed</div>
          <div class="v">Active</div>
        </div>

        <div class="kv-row">
          <div class="k">Storage Mode</div>
          <div class="v">Local (browser storage)</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h3>Data</h3></div>

      <div class="card-body">
        <button class="btn btn-danger btn-block" id="resetAllBtn">
          ${icon('trash',16)} Reset demo data
        </button>
      </div>
    </div>
  `;

  document.getElementById('settingsLogoPreview').innerHTML =
    `<img src="${STATE.logo || DEFAULT_LOGO}" alt="Logo preview">`;

  document.getElementById('changePasswordForm')
    .addEventListener('submit', event=>{
      event.preventDefault();

      const accountId = sessionStorage.getItem('hirayaEmployeeID') ||
        (CURRENT_ROLE === 'admin' ? 'HIRAYA001' : 'HIRAYA002');
      const account = AUTH_ACCOUNTS[accountId];
      const currentPassword = document.getElementById('currentPassword').value;
      const newPassword = document.getElementById('newPassword').value;
      const confirmPassword = document.getElementById('confirmPassword').value;
      const message = document.getElementById('passwordChangeMessage');

      const showError = text=>{
        message.style.color = 'var(--rust)';
        message.textContent = text;
      };

      if(!account || account.role !== CURRENT_ROLE){
        showError('Could not identify the signed-in account. Please sign in again.');
        return;
      }

      if(getAccountPassword(account) !== currentPassword){
        showError('Current password is incorrect.');
        return;
      }

      if(newPassword.length < 8){
        showError('New password must be at least 8 characters.');
        return;
      }

      if(newPassword !== confirmPassword){
        showError('New password and confirmation do not match.');
        return;
      }

      if(newPassword === currentPassword){
        showError('Choose a new password different from your current password.');
        return;
      }

      try{
        localStorage.setItem(account.passwordKey,newPassword);
      }catch(error){
        console.error('Password update failed:',error);
        showError('Could not save the password in this browser. Check storage permissions and try again.');
        return;
      }

      document.getElementById('changePasswordForm').reset();
      message.style.color = 'var(--brand-700)';
      message.textContent = 'Password updated. Use the new password the next time you sign in.';
    });

  const logoDrop = document.getElementById('logoDrop');
  const logoFile = document.getElementById('logoFile');

  logoDrop.addEventListener('click', ()=>logoFile.click());

  logoFile.addEventListener('change', e=>{
    const f = e.target.files[0];
    if(!f) return;

    const reader = new FileReader();

    reader.onload = ev=>{
      resizeImage(ev.target.result,200,dataUrl=>{
        STATE.logo = dataUrl;
        persist();
        renderBrandLogo();
        toast('Logo updated');
        viewSettings();
      });
    };

    reader.readAsDataURL(f);
  });

  const resetBtn = document.getElementById('resetLogoBtn');

  if(resetBtn){
    resetBtn.addEventListener('click', ()=>{
      STATE.logo = null;
      persist();
      renderBrandLogo();
      viewSettings();
      toast('Logo reset');
    });
  }

  document.getElementById('themeLight').addEventListener('click', ()=>{
    STATE.theme='light';
    persist();
    applyTheme();
    viewSettings();
  });

  document.getElementById('themeDark').addEventListener('click', ()=>{
    STATE.theme='dark';
    persist();
    applyTheme();
    viewSettings();
  });

  document.getElementById('resetAllBtn').addEventListener('click', ()=>{
    if(confirm('Reset all demo data to defaults? This clears everything in local storage.')){
      STATE = defaultState();
      persist();
      applyTheme();
      renderBrandLogo();
      go('dashboard');
      toast('Demo data reset');
    }
  });

  wireCommon();
}


/* =========================================================
   VIEW: USER MANAGEMENT
   ========================================================= */

function viewUsers(){
  const rows = STATE.users.map(u=>`
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:8px">
          <div class="avatar"
            style="width:28px;height:28px;font-size:11px;background:var(--brand-600)">
            ${initials(u.name)}
          </div>
          ${u.name}
        </div>
      </td>

      <td>${u.email}</td>
      <td>${u.role}</td>

      <td>
        <span class="pill ${u.status==='Active'?'pill-healthy':'pill-mild'}">
          ${u.status}
        </span>
      </td>

      <td>
        <button class="btn btn-ghost btn-sm"
          data-remove-user="${u.id}">
          ${icon('trash',13)}
        </button>
      </td>
    </tr>
  `).join('');

  document.getElementById('view').innerHTML = `
    <div class="card">
      <div class="card-head"><h3>Invite User</h3></div>

      <div class="card-body"
        style="display:flex;gap:10px;flex-wrap:wrap">

        <input type="text" id="newUserName"
          placeholder="Full name" style="flex:1;min-width:140px">

        <input type="email" id="newUserEmail"
          placeholder="Email address" style="flex:1;min-width:160px">

        <select id="newUserRole" style="width:auto">
          <option>Administrator</option>
          <option>Agronomist</option>
          <option>Field Technician</option>
        </select>

        <button class="btn btn-primary" id="addUserBtn">
          ${icon('plus',16)} Invite
        </button>
      </div>
    </div>

    <div class="card">
      <div class="card-head">
        <h3>Accounts (${STATE.users.length})</h3>
      </div>

      <div class="card-body pad0">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>

            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  document.getElementById('addUserBtn').addEventListener('click', ()=>{
    const name = document.getElementById('newUserName').value.trim();
    const email = document.getElementById('newUserEmail').value.trim();
    const role = document.getElementById('newUserRole').value;

    if(!name || !email){
      return toast('Enter a name and email');
    }

    STATE.users.push({
      id:uid('u'),
      name,
      email,
      role,
      status:'Invited'
    });

    persist();
    viewUsers();
    toast('Invitation sent');
  });

  document.querySelectorAll('[data-remove-user]').forEach(b=>{
    b.addEventListener('click', ()=>{
      STATE.users = STATE.users.filter(
        u=>u.id!==b.getAttribute('data-remove-user')
      );

      persist();
      viewUsers();
    });
  });

  wireCommon();
}


/* =========================================================
   ROUTER + COMMON WIRES
   ========================================================= */

function wireCommon(){
  document.querySelectorAll('[data-goto]').forEach(el=>{
    el.addEventListener('click', ()=>{
      go(el.getAttribute('data-goto'));
    });
  });
}


function renderView(){
  // Prevent unauthorized routes from opening.
  if(typeof canAccessRoute === 'function' && !canAccessRoute(ROUTE)){
    ROUTE = CURRENT_ROLE === 'admin' ? 'dashboard' : 'history';
  }

  switch(ROUTE){
    case 'dashboard':
      return viewDashboard();

    case 'detection':
      return viewDetection();

    case 'history':
      return viewHistory();

    case 'analytics':
      return viewAnalytics();

    case 'reports-weekly':
      return viewReports('weekly');

    case 'reports-monthly':
      return viewReports('monthly');

    case 'crops':
      return viewCrops();

    case 'agribot':
      return viewAgribot();

    case 'treatments':
      return viewTreatments();

    case 'knowledge':
      return viewKnowledge();

    case 'settings':
      return viewSettings();

    case 'usermgmt':
      return viewUsers();

    default:
      return viewDashboard();
  }
}


/* =========================================================
   INITIALIZATION
   ========================================================= */

document.getElementById('menuBtn').innerHTML = icon('menu',18);

document.getElementById('menuBtn').addEventListener('click', ()=>{
  const sb = document.getElementById('sidebar');

  sb.classList.contains('open')
    ? closeSidebar()
    : openSidebar();
});

document.getElementById('scrim').addEventListener('click', closeSidebar);

document.getElementById('notifBtn').innerHTML = icon('bell',17);

document.getElementById('notifBtn').addEventListener('click', ()=>{
  toast('3 unread notifications');
});

document.getElementById('themeBtn').addEventListener('click', ()=>{
  STATE.theme = STATE.theme==='dark' ? 'light' : 'dark';
  persist();
  applyTheme();
});

applyTheme();
renderBrandLogo();

// Start at the correct page for the logged-in role.
go(CURRENT_ROLE === 'admin' ? 'dashboard' : 'history');
