{
const COLORS={gyarto:'#d8bd7a',beszallito:'#c98a5a',forgalmazo:'#62b6b0',szerviz:'#ec8f4e',oktatas:'#a891e6',befekteto:'#6fa0ea',intezmeny:'#a3aab0',ugyfel:'#8cc98f',terbeli:'#e07aa8',bestofrobots:'#ffffff'};
const SECS=[['gyartok','gyarto'],['beszallitok','beszallito'],['terbeli','terbeli'],['forgalmazok','forgalmazo'],['szerviz','szerviz'],['oktatas','oktatas'],['befektetok','befekteto'],['intezmenyek','intezmeny'],['ugyfelek','ugyfel']];
const SEED=window.BOR_SEED||null;
function withTr(k,docs){if(!SEED||!Array.isArray(SEED[k]))return docs;const ix=Object.fromEntries(SEED[k].map(d=>[d.id,d]));
  return docs.map(d=>{const s=ix[d.id];if(s){if(!d.web&&s.web)d={...d,web:s.web};if(!d.learn&&s.learn)d={...d,learn:s.learn}}if(d.tr)return d;if(!s||!s.tr)return d;const tr={};
    for(const L in s.tr){tr[L]={};for(const f in s.tr[L]){if(f==='avail'||f==='service'){const o={};for(const lo in s.tr[L][f]){if((d[f]||{})[lo]===(s[f]||{})[lo])o[lo]=s.tr[L][f][lo]}tr[L][f]=o}else if(d[f]===s[f])tr[L][f]=s.tr[L][f]}}
    return{...d,tr}})}
const S={joints:[],videos:[],actors:[],links:[],metrics:[],events:[],glossary:[],sources:[],products:[],fin:[],csemege:[],careers:[],funding:[],anatomy:[],calendar:[],courses:[],suppliers:[],supsubs:[],meta:null};if(window.BOR_SEED)Object.assign(S,window.BOR_SEED);const ERR=[];const PAGE=window.BOR_PAGE||new URLSearchParams(location.search).get('page')||'';document.body.classList.add('page-'+(PAGE||'home'));const pageHref=p=>window.BOR_WIX?'/'+p+'.html':'?page='+p;var COA='',COF='',CALC='',CALK='',ANP='kez',FUC='',GF={cat:'',q:''},JF={country:'',work:new Set(),kind:new Set()};
const on=new Set(Object.keys(COLORS));let sel=null,q='',globe=null,land=null,dbState='';
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=u=>typeof u==='string'&&u.startsWith('https://')?u:null;
const LOC={hu:'hu-HU',en:'en-US',es:'es-MX',de:'de-DE',fr:'fr-FR',pt:'pt-BR',zh:'zh-CN'};
const nf=()=>new Intl.NumberFormat(LOC[LANG]);
const fmt=(v,u)=>{if(typeof v!=='number')return esc(v);const f=nf();if(LANG==='zh'){const s=v>=1e8?f.format(+(v/1e8).toFixed(1))+'亿':v>=1e4?f.format(+(v/1e4).toFixed(1))+'万':f.format(v);return s+(u?' '+esc(u):'')}let s=v>=1e9?f.format(+(v/1e9).toFixed(1))+' '+t('bn'):v>=1e6?f.format(+(v/1e6).toFixed(1))+' '+t('mn'):f.format(v);return s+(u?' '+esc(u):'')};
const roleName=r=>T[LANG].roles[r]||T.en.roles[r]||r;
const roleOf=a=>(a.roles||[]).find(r=>COLORS[r])||'intezmeny';
const color=a=>COLORS[roleOf(a)];
const byId=()=>Object.fromEntries(S.actors.map(a=>[a.id,a]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return h};
const pos=a=>{const h=hash(a.id);return{lat:+a.lat+((h&255)/255-.5)*1.2,lng:+a.lng+(((h>>8)&255)/255-.5)*1.2}};
const visible=a=>!a.internal&&(a.roles||[]).some(r=>on.has(r))&&(!q||[a.name,a.country,a.city,tx(a,'country'),tx(a,'city'),...Object.values(a.tr||{}).flatMap(l=>[l.country,l.city]),(a.roles||[]).map(roleName).join(' ')].join(' ').toLowerCase().includes(q));

function applyStatic(){
  document.documentElement.lang=LANG;document.title=t('title');
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
  document.querySelectorAll('[data-ih]').forEach(e=>e.innerHTML=t(e.dataset.ih));
  document.querySelectorAll('[data-ia]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.ia)));
  document.querySelectorAll('[data-ip]').forEach(e=>e.setAttribute('placeholder',t(e.dataset.ip)));
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===LANG));
  const N=t('nav');
  $('secnav').innerHTML=[['karrier',t('jbNav')],['robotok',N.robotok],['anatomia',t('anNav')],['penzugy',t('finNav')],['befektetes',t('fuNav')],['csemege',t('csNav')],['szamok',N.szamok],...SECS.map(s=>[s[0],t('secs')[s[0]][0]]),['hirek',N.hirek],['szoszedet',N.szoszedet],['forrasok',N.forrasok]].map(([h,x])=>`<a href="${h==='anatomia'?pageHref('anatomia'):'#'+h}">${esc(x)}</a>`).join('');if($('langs2'))$('langs2').innerHTML=$('langs').innerHTML;if($('homeLink'))$('homeLink').href=window.BOR_WIX?'/':'?';
  $('roles').innerHTML=Object.entries(COLORS).map(([k,c])=>`<button class="chip" aria-pressed="${on.has(k)}" data-r="${k}"><span class="dot" style="background:${c}"></span>${esc(roleName(k))}</button>`).join('');
  if(globe)$('gnote').textContent=t('gReady');
}
document.addEventListener('click',e=>{if(!e.target.closest('#langs,#langs2'))return;const b=e.target.closest('[data-lang]');if(!b)return;LANG=b.dataset.lang;try{localStorage.setItem('bor_lang',LANG)}catch(e){}try{const m=location.pathname.match(/^\/(hu|en|es|de|fr|pt|zh)(\/|$)/);if(m)history.replaceState(null,'',location.pathname.replace(/^\/(hu|en|es|de|fr|pt|zh)/,'/'+LANG)+location.search+location.hash)}catch(x){}applyStatic();renderQuiz();renderAll();if($('result').innerHTML)recommend(false)});
$('roles').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;const r=b.dataset.r;on.has(r)?on.delete(r):on.add(r);b.setAttribute('aria-pressed',on.has(r));drawGlobe()});
$('q').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();drawGlobe(true)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(b){pick(b.dataset.pick);$('globe').scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})}});

function tags(a){return`<span class="tags">${(a.roles||[]).filter(r=>COLORS[r]).map(r=>`<span class="tag" style="background:${COLORS[r]}">${esc(roleName(r))}</span>`).join('')}</span>`}
var popOpen=false;
function pick(id){sel=id;popOpen=true;renderDetail();drawGlobe();const a=byId()[id];if(a&&globe){const p=pos(a);stopSpin();globe.pointOfView({lat:p.lat,lng:p.lng,altitude:.5},reduce?0:900);setTimeout(lab,950)}}
function renderDetail(){
  const a=byId()[sel];if(!a){renderPop(null);$('detail').innerHTML=`<p class="meta">${esc(t('pickHint'))}</p>`;return}
  const m=byId();const ties=S.links.filter(l=>(l.from===a.id||l.to===a.id)&&!m[l.from===a.id?l.to:l.from]?.internal);
  const mets=S.metrics.filter(x=>x.actor===a.id).sort((x,y)=>String(y.period).localeCompare(String(x.period)));
  const evs=S.events.filter(e=>(e.actors||[]).includes(a.id)).sort((x,y)=>String(y.date).localeCompare(String(x.date))).slice(0,4);
  const w=safe(a.web);
  renderPop(a,w);
  $('detail').innerHTML=`<h3>${esc(a.name)}</h3><p class="meta">${esc([tx(a,'city'),tx(a,'country')].filter(Boolean).join(', '))}${a.founded?' · '+esc(t('founded'))+' '+esc(a.founded):''}${a.listed?' · '+esc(tx(a,'listed')):''}</p>${tags(a)}<p>${esc(tx(a,'desc'))}</p>${w||safe(a.learn)?`<p class="links">${w?`<a href="${esc(w)}" target="_blank" rel="noopener">${esc(t('web'))} ↗</a>`:''}${safe(a.learn)?`<a href="${esc(a.learn)}" target="_blank" rel="noopener">${esc(t('course'))} ↗</a>`:''}</p>`:''}
  ${mets.length?`<div><b>${esc(t('numbers'))}</b>${mets.map(x=>`<div class="tie"><span>${esc(tx(x,'label')||x.metric)} (${esc(tx(x,'period'))})</span><b style="margin-left:auto">${fmt(x.value,tx(x,'unit'))}</b></div>`).join('')}</div>`:''}
  ${ties.length?`<div><b>${esc(t('ties'))}</b>${ties.map(l=>{const o=m[l.from===a.id?l.to:l.from];return o?`<div class="tie"><span>${esc(tx(l,'label')||l.type)}</span><button class="linkbtn" data-pick="${esc(o.id)}" style="margin-left:auto">${esc(o.name)}</button></div>`:''}).join('')}</div>`:''}
  ${evs.length?`<div><b>${esc(t('news'))}</b>${evs.map(e=>`<div class="tie"><span>${esc(e.date)}</span><span>${safe(e.url)?`<a href="${esc(e.url)}">${esc(tx(e,'title'))}</a>`:esc(tx(e,'title'))}</span></div>`).join('')}</div>`:''}`;
}

/* ---------- globe ---------- */
let lastKey='';
function drawGlobe(fly){
  if(!globe)return;const m=byId();const vis=S.actors.filter(a=>visible(a)&&isFinite(+a.lat)&&isFinite(+a.lng));const vset=new Set(vis.map(a=>a.id));
  const key=LANG+'|'+sel+'|'+vis.map(a=>a.id+':'+a.name+':'+a.size).join(',');
  if(key!==lastKey){lastKey=key;globe.htmlElementsData(vis.map(a=>({...a,...pos(a)})))}
  const arcs=S.links.filter(l=>vset.has(l.from)&&vset.has(l.to)).map(l=>{const A=pos(m[l.from]),B=pos(m[l.to]);const hot=sel&&(l.from===sel||l.to===sel);return{sLat:A.lat,sLng:A.lng,eLat:B.lat,eLng:B.lng,hot,label:tx(l,'label')||l.type,c:color(m[l.from])}});
  globe.arcsData(arcs);
  if(fly&&q&&vis.length&&vis.length<=8){const p=pos(vis[0]);globe.pointOfView({lat:p.lat,lng:p.lng,altitude:vis.length===1?.6:1.2},reduce?0:700)}
}
function marker(d){
  const el=document.createElement('button');el.type='button';el.className='mk'+((+d.size||1)>=4?' big':'')+(d.id===sel?' on':'');
  const s=6+(+d.size||1)*3;const dot=document.createElement('span');dot.className='md';dot.style.width=dot.style.height=s+'px';dot.style.background=d.id===sel?'#fff':color(d);
  const lb=document.createElement('span');lb.className='ml';lb.textContent=d.name;el.append(dot,lb);el.title=d.name+' · '+(tx(d,'country')||'');
  el.dataset.sz=(+d.size||1);el.addEventListener('click',e=>{e.stopPropagation();pick(d.id)});el.style.pointerEvents='auto';return el;
}
const VIEWS={vilag:{lat:30,lng:40,altitude:2.3},europa:{lat:49,lng:12,altitude:.55},latam:{lat:-12,lng:-62,altitude:1.5},kina:{lat:31,lng:116,altitude:.6},amerika:{lat:38,lng:-98,altitude:.9},jpkr:{lat:36,lng:132,altitude:.7}};
const lab=()=>{if(!globe)return;const alt=globe.pointOfView().altitude;$('gw').classList.toggle('near',alt<1.1)};
/* label declutter: when zoomed in, show a label only if it does not overlap a more important one (selected first, then bigger actors); hovering always shows a label */
function declutter(){const gw=$('gw');if(!gw)return;const mks=[...gw.querySelectorAll('.mk')];mks.forEach(m=>m.classList.remove('nolab'));if(!gw.classList.contains('near'))return;
  const hid=m=>{for(let n=m;n&&n!==gw;n=n.parentElement){const st=n.style;if(st&&(st.display==='none'||st.visibility==='hidden'||st.opacity==='0'))return true}return false};
  const items=mks.map(m=>({m,r:m.getBoundingClientRect(),w:(m.classList.contains('on')?1e6:0)+(+m.dataset.sz||1)})).filter(o=>o.r.width>0&&!hid(o.m)).sort((a,b)=>b.w-a.w);
  const placed=[];for(const o of items){const r=o.r;const hit=placed.some(q=>r.left<q.right+3&&r.right+3>q.left&&r.top<q.bottom+2&&r.bottom+2>q.top);if(hit)o.m.classList.add('nolab');else placed.push(r)}}
let dcKey='';setInterval(()=>{if(!globe||document.hidden)return;const pv=globe.pointOfView();const key=[pv.lat,pv.lng,pv.altitude].map(v=>Math.round(v*40)).join()+'|'+sel+'|'+document.querySelectorAll('#globe .mk').length;if(key===dcKey)return;dcKey=key;declutter()},300);
const stopSpin=()=>{if(globe)globe.controls().autoRotate=false};
$('zin').addEventListener('click',()=>zm(.6));$('zout').addEventListener('click',()=>zm(1.6));
function zm(f){if(!globe)return;stopSpin();const p=globe.pointOfView();globe.pointOfView({altitude:Math.min(4,Math.max(.08,p.altitude*f))},reduce?0:300);setTimeout(lab,350)}
$('views').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b||!globe)return;stopSpin();globe.pointOfView(VIEWS[b.dataset.v],reduce?0:900);setTimeout(lab,950)});
let inView=true,restarts=0;
new IntersectionObserver(es=>{inView=es[0].isIntersecting;if(!globe)return;try{inView?globe.resumeAnimation():globe.pauseAnimation()}catch(e){}},{threshold:0}).observe($('gw'));
document.addEventListener('visibilitychange',()=>{if(!globe)return;try{document.hidden||!inView?globe.pauseAnimation():globe.resumeAnimation()}catch(e){}});
function destroyGlobe(){try{globe&&globe._destructor&&globe._destructor()}catch(e){}globe=null;lastKey='';$('globe').innerHTML=''}
function initGlobe(){
  if(typeof Globe!=='function'){$('gnote').textContent=t('gNo');return}
  try{
    const el=$('globe');let pov=null;
    globe=Globe({rendererConfig:{antialias:false,alpha:true,powerPreference:'low-power'},animateIn:false})(el)
      .width(el.clientWidth).height(el.clientHeight)
      .backgroundColor('rgba(0,0,0,0)').showAtmosphere(true).atmosphereColor('#d8bd7a').atmosphereAltitude(.1)
      .htmlLat('lat').htmlLng('lng').htmlAltitude(.008).htmlElement(marker)
      .arcStartLat('sLat').arcStartLng('sLng').arcEndLat('eLat').arcEndLng('eLng').arcColor(d=>sel?(d.hot?['#ffffff','#d8bd7a']:['rgba(255,255,255,.05)','rgba(255,255,255,.05)']):[d.c,'rgba(216,189,122,.3)']).arcStroke(d=>d.hot?.6:.3).arcAltitudeAutoScale(.3)
      .arcLabel(d=>esc(d.label)).arcDashLength(.5).arcDashGap(.15).arcDashAnimateTime(reduce?0:4000)
      .polygonCapColor(()=>'#16140f').polygonSideColor(()=>'rgba(0,0,0,0)').polygonStrokeColor(()=>'#6b5c3c').polygonAltitude(.003);
    globe.globeMaterial().color.set('#050608');
    const r=globe.renderer();r.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));
    const cv=r.domElement;
    cv.addEventListener('webglcontextlost',ev=>{ev.preventDefault();cv.style.visibility='hidden';$('gnote').textContent=t('gRestart');pov=globe&&globe.pointOfView();
      setTimeout(()=>{if(cv.style.visibility==='hidden'&&restarts<5){restarts++;destroyGlobe();initGlobe();if(globe&&pov)globe.pointOfView(pov)}},1500)},false);
    cv.addEventListener('webglcontextrestored',()=>{cv.style.visibility='';$('gnote').textContent=t('gReady');lastKey='';drawGlobe();if(land)globe.polygonsData(land)},false);
    if(!window.__ro){window.__ro=new ResizeObserver(()=>{if(globe)globe.width($('globe').clientWidth).height($('globe').clientHeight)});window.__ro.observe(el)}
    const c=globe.controls();c.enableZoom=false;c.autoRotate=!reduce&&restarts===0;c.autoRotateSpeed=.3;el.addEventListener('pointerdown',stopSpin,{once:true});
    globe.onZoom&&globe.onZoom(lab);
    globe.pointOfView(VIEWS.vilag);
    (land?Promise.resolve({features:land}):window.BOR_LAND?Promise.resolve(window.BOR_LAND):fetch('land.json').then(r=>r.json())).then(g=>{land=g.features;if(globe)globe.polygonsData(land)}).catch(()=>{});
    $('gnote').textContent=t('gReady');
    if(!inView)globe.pauseAnimation();
    drawGlobe();
  }catch(e){globe=null;$('gnote').textContent=t('gNo')}
}

/* ---------- sections ---------- */
function renderKpis(){
  const k=S.metrics.filter(x=>x.kpi).sort((a,b)=>(a.order||99)-(b.order||99));
  $('kpis').innerHTML=k.length?k.map(x=>`<div class="kpi"><div class="v">${fmt(x.value,tx(x,'unit'))}</div><div class="l">${esc(tx(x,'label'))} · ${esc(tx(x,'period'))}</div>${safe(x.source)?`<a class="src" href="${esc(x.source)}">${esc(t('source'))}</a>`:''}</div>`).join(''):`<p class="empty">${esc(t('noMetrics'))}</p>`;
  const groups={};for(const x of S.metrics){if(!x.chart)continue;(groups[x.chart]=groups[x.chart]||{title:tx(x,'chart'),rows:[]}).rows.push(x)}
  const m=byId();
  $('charts').innerHTML=Object.values(groups).map(({title,rows})=>{
    const max=Math.max(...rows.map(r=>+r.value||0))||1;const per={};rows.forEach(r=>{(per[tx(r,'period')]=per[tx(r,'period')]||[]).push(r)});
    return`<div class="bars"><h3>${esc(title)}</h3>${Object.keys(per).sort().map(p=>`<div class="grp">${esc(p)}</div>${per[p].sort((a,b)=>b.value-a.value).map(r=>`<div class="row"><span>${esc(m[r.actor]?.name||tx(r,'label'))}</span><span class="track"><span class="fill" style="display:block;width:${Math.max(1,(+r.value/max)*100).toFixed(1)}%;background:${m[r.actor]?color(m[r.actor]):'var(--brown)'}"></span></span><span class="num">${fmt(+r.value,tx(r,'unit'))}</span></div>`).join('')}`).join('')}<p class="src">${[...new Set(rows.map(r=>r.source).filter(safe))].map((u,i)=>`<a href="${esc(u)}">${esc(t('source'))} ${i+1}</a>`).join(' · ')}</p></div>`}).join('');
}
function nameCell(a,r){const u=(r==='oktatas'&&safe(a.learn))||safe(a.web);const g=`<button type="button" class="globebtn" data-pick="${esc(a.id)}" title="${esc(t('showOnMap'))}" aria-label="${esc(a.name+': '+t('showOnMap'))}">◎</button>`;
  return`<button type="button" class="linkbtn" data-prof="${esc(a.id)}"><b>${esc(a.name)}</b></button> ${g}`}
function renderSecs(){
  const th=t('thActors');
  $('rolesecs').innerHTML=SECS.map(([id,r])=>{const [title,lead]=t('secs')[id];const list=S.actors.filter(a=>!a.internal&&(a.roles||[]).includes(r)).sort((a,b)=>(b.size||0)-(a.size||0)||a.name.localeCompare(b.name));
    const ids=new Set(list.map(a=>a.id));const lat=S.events.filter(e=>(e.actors||[]).some(x=>ids.has(x))).sort((x,y)=>String(y.date).localeCompare(String(x.date))).slice(0,2);
    return`<section class="band sec" id="${id}"><div class="wrap"><h2>${esc(title)}</h2><p class="lead">${esc(lead)}</p>${lat.length?`<div class="latest"><span class="eyebrow">${esc(t('latest'))}</span>${lat.map(e=>`<div><time>${esc(e.date)}</time> ${safe(e.url)?`<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(tx(e,'title'))}</a>`:esc(tx(e,'title'))}</div>`).join('')}</div>`:''}${list.length?`<table class="stack" style="margin-top:16px"><thead><tr>${th.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${list.map(a=>`<tr><td data-l="${esc(th[0])}">${nameCell(a,r)}</td><td data-l="${esc(th[1])}">${esc(tx(a,'country'))}</td><td data-l="${esc(th[2])}">${tags(a)}</td><td data-l="${esc(th[3])}">${esc(tx(a,'desc'))}</td></tr>`).join('')}</tbody></table>`:`<p class="empty">${esc(t('noActors'))}</p>`}</div></section>`}).join('');
}
function renderRest(){
  const ev=[...S.events].sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  $('news').innerHTML=ev.length?`<ul>${ev.map(e=>`<li><time>${esc(e.date)}</time>${safe(e.url)?`<a href="${esc(e.url)}"><b>${esc(tx(e,'title'))}</b></a>`:`<b>${esc(tx(e,'title'))}</b>`}<br><span class="meta">${esc(tx(e,'summary'))}</span></li>`).join('')}</ul>`:`<p class="empty">${esc(t('noNews'))}</p>`;
  const gcs=[...new Set(S.glossary.map(g=>tx(g,'cat')).filter(Boolean))].sort((x,y)=>x.localeCompare(y,LANG));if(GF.cat&&!gcs.includes(GF.cat))GF.cat='';
  $('gcat').innerHTML=[['',t('vAll')],...gcs.map(c=>[c,c])].map(([v,l])=>`<button type="button" class="cap" aria-pressed="${GF.cat===v}" data-gc="${esc(v)}">${esc(l)}</button>`).join('');$('gq').placeholder=t('glSearch');
  const gl=[...S.glossary].filter(g=>(!GF.cat||tx(g,'cat')===GF.cat)&&(!GF.q||[tx(g,'term'),g.en,g.term,tx(g,'short'),tx(g,'long')].join(' ').toLowerCase().includes(GF.q))).sort((a,b)=>String(tx(a,'term')).localeCompare(String(tx(b,'term')),LANG));
  $('gloss').innerHTML=gl.length?gl.map(g=>`<details><summary>${esc(tx(g,'term'))}${g.en&&LANG!=='en'&&g.en!==tx(g,'term')?` <span class="gen">${esc(g.en)}</span>`:''}</summary><p><b>${esc(tx(g,'short'))}</b></p>${tx(g,'long')?`<p>${esc(tx(g,'long'))}</p>`:''}${safe(g.video)?`<p><a href="${esc(g.video)}">${esc(t('video'))}</a></p>`:''}</details>`).join(''):`<p class="empty">${esc(t('noGloss'))}</p>`;
  const mk=S.actors.filter(a=>!a.internal&&(a.roles||[]).includes('gyarto')&&safe(a.web)).map(a=>({name:a.name,url:a.web,cat:t('srcMaker'),lang:'–',why:t('srcMakerWhy'),_m:1}));const sr=[...S.sources,...mk].sort((a,b)=>String(tx(a,'cat')).localeCompare(String(tx(b,'cat')),LANG)||String(a.name).localeCompare(String(b.name)));const th=t('thSrc');
  $('srcs').innerHTML=sr.length?`<table class="stack"><thead><tr>${th.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${sr.map(s=>`<tr><td data-l="${esc(th[0])}">${safe(s.url)?`<a href="${esc(s.url)}">${esc(tx(s,'name'))}</a>`:esc(tx(s,'name'))}</td><td data-l="${esc(th[1])}">${esc(s._m?s.cat:tx(s,'cat'))}</td><td data-l="${esc(th[2])}">${esc(s._m?s.lang:tx(s,'lang'))}</td><td data-l="${esc(th[3])}">${esc(s._m?s.why:tx(s,'why'))}</td></tr>`).join('')}</tbody></table>`:`<p class="empty">${esc(t('noSrc'))}</p>`;
  const mm=S.meta;const cnt=`${S.actors.filter(a=>!a.internal).length} ${t('actorsN')} · ${S.links.length} ${t('linksN')}`;
  $('stamp').textContent=(mm?`${t('updated')}: ${mm.updatedAt||'–'} · `:'')+cnt+(dbState?' · '+t(dbState):'');
  $('foot').textContent=(mm&&tx(mm,'note')?tx(mm,'note'):'')+(ERR.length?' '+t('liveDb')+' '+ERR.join(', '):'');
}

/* ---------- robot finder ---------- */
const QK=['use','budget','place','dev','size','when','loc'];
const A2={};
let QI=0;const MULTI=new Set(['use','place']);
function renderQuiz(){
  const Q=t('QS'),n=QK.length;if(QI>=n){$('quiz').innerHTML=`<div class="qprog"><div class="qbar"><span style="width:100%"></span></div><button type="button" class="btn2" data-qnav="restart">↺ ${esc(t('qRestart'))}</button></div>`;return}
  const k=QK[QI];const [title,opts]=Q[k];const multi=MULTI.has(k);const cur=A2[k]||[];
  $('quiz').innerHTML=`<div class="qprog"><div class="qbar"><span style="width:${(QI/n*100).toFixed(1)}%"></span></div><span class="meta">${esc(t('qStep').replace('{i}',QI+1).replace('{n}',n))}</span></div>
  <div class="qq qanim"><h3>${esc(title)}${multi?` <span class="meta">${esc(t('multi'))}</span>`:''}</h3><div class="chips">${Object.entries(opts).map(([v,l])=>`<button type="button" class="chip" aria-pressed="${cur.includes(v)}" data-q="${k}" data-v="${esc(v)}">${esc(l)}</button>`).join('')}</div></div>
  <div class="qnav">${QI?`<button type="button" class="btn2" data-qnav="back">← ${esc(t('qBack'))}</button>`:''}<button type="button" class="go" data-qnav="next"${cur.length?'':' disabled'}>${esc(QI===n-1?t('go'):t('qNext'))} →</button></div>`;
}
function qNext(){QI++;if(QI>=QK.length){renderQuiz();recommend(true)}else renderQuiz()}
$('quiz').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b){const k=b.dataset.q;let cur=A2[k]||[];const v=b.dataset.v;
    if(MULTI.has(k)){cur=cur.includes(v)?cur.filter(x=>x!==v):[...cur,v];A2[k]=cur;renderQuiz()}else{A2[k]=[v];renderQuiz();setTimeout(qNext,reduce?0:280)}return}
  const nv=e.target.closest('[data-qnav]');if(!nv)return;const d=nv.dataset.qnav;
  if(d==='back'){QI=Math.max(0,QI-1);renderQuiz()}else if(d==='next')qNext();else if(d==='restart'){QI=0;for(const k in A2)delete A2[k];$('result').innerHTML='';shown=null;renderQuiz()}});
function score(p){
  let s=0;const use=A2.use||[];use.forEach(u=>{if((p.uses||[]).includes(u))s+=4});
  const bud=(A2.budget||[])[0];const pr=+p.priceUsd||0;
  if(bud==='berles')s+=p.rent?4:-1;else if(bud){const lim=+bud;s+=pr&&pr<=lim*1000?3:(pr<=lim*1500?0:-4)}
  const pls=A2.place||[];if(pls.some(x=>(p.places||[]).includes(x)))s+=2;
  const dv=(A2.dev||[])[0];if(dv==='igen')s+=p.dev?2:-2;if(dv==='nem')s+=p.dev?0:1;
  const sz=(A2.size||[])[0];const h=+(p.hNum||p.heightCm)||0;if(sz==='kicsi')s+=h<140?2:-1;if(sz==='felnott')s+=h>=150?2:-1;
  const lo=(A2.loc||[])[0];if(lo&&lo!=='mas'){s+=reg(p,'avail',lo)?2:-2}
  const wh=(A2.when||[])[0];if(wh==='most')s+=p.fast?2:-2;
  return s;
}
function silhouette(p){const h=Math.max(60,Math.min(190,+(p.hNum||p.heightCm)||130));const k=h/190;const c=color(byId()[p.maker]||{roles:['gyarto']});
  return`<svg viewBox="0 0 200 260" role="img" aria-label="${esc(p.name)}, ${esc(t('sketch'))}, ${esc(h)} cm"><line x1="20" y1="245" x2="180" y2="245" stroke="#3a3326"/><g transform="translate(100 245) scale(${k.toFixed(3)}) translate(-100 -245)" fill="${c}" opacity=".92"><circle cx="100" cy="40" r="20"/><rect x="74" y="66" width="52" height="78" rx="14"/><rect x="50" y="70" width="16" height="70" rx="8"/><rect x="134" y="70" width="16" height="70" rx="8"/>${(p.caps||[]).includes('kerek')&&!(p.caps||[]).includes('jar')?'<rect x="88" y="146" width="24" height="60" rx="6"/><rect x="62" y="204" width="76" height="22" rx="8"/><circle cx="74" cy="234" r="10"/><circle cx="126" cy="234" r="10"/>':'<rect x="78" y="146" width="18" height="96" rx="9"/><rect x="104" y="146" width="18" height="96" rx="9"/>'}</g><text x="190" y="${(245-190*k+6).toFixed(0)}" fill="#a7a196" font-size="12" text-anchor="end" font-family="Inter">${esc(h)} cm</text></svg>`}
const sub=(p,f,lo)=>{const tr=p.tr&&p.tr[LANG]&&p.tr[LANG][f];return (tr&&tr[lo])||(p[f]||{})[lo]||''};
const RKEYS={us:['us'],latam:['mx'],eu:['eu','hu'],cn:['cn'],asia:['asia'],am:['us','mx'],mas:[]};
const reg=(p,f,r)=>{for(const k of (RKEYS[r]||[r])){const v=sub(p,f,k);if(v)return v}if(f==='avail'&&r==='cn'){const m=byId()[p.maker];if(m&&m.country==='Kína')return t('cnMaker')}return ''};
function ranked(){return (S.products||[]).filter(p=>['kaphato','elorendel','berel'].includes(p.status||'kaphato')).map(p=>({p,s:score(p)})).sort((a,b)=>b.s-a.s).map(x=>x.p)}
let shown=null;
function showProduct(best,others,titleKey){
  shown={id:best.id,titleKey};
  const lo=(A2.loc||[])[0]||'mas';const mk=byId()[best.maker];const link=safe(best.buy);
  $('result').innerHTML=`<div class="res ranim"><div>${silhouette(best)}</div><div><p class="eyebrow">${esc(t(titleKey))}</p><h3>${esc(best.name)}</h3><p>${esc(tx(best,'summary'))}</p><dl>
  <dt>${esc(t('rMaker'))}</dt><dd>${esc(mk?mk.name:best.maker)}</dd><dt>${esc(t('rPrice'))}</dt><dd>${esc(tx(best,'price'))}</dd><dt>${esc(t('rSize'))}</dt><dd>${esc([best.heightCm?tx(best,'heightCm')+' cm':'',best.weightKg&&best.weightKg!=='–'?tx(best,'weightKg')+' kg':''].filter(Boolean).join(' · ')||'–')}</dd><dt>${esc(t('rRun'))}</dt><dd>${esc(tx(best,'runtime')||'–')}</dd>
  <dt>${esc(t('rAvail'))}</dt><dd>${esc(reg(best,'avail',lo)||t('noDist'))}</dd><dt>${esc(t('rSvc'))}</dt><dd>${esc(reg(best,'service',lo)||t('svcDefault'))}</dd><dt>${esc(t('rCert'))}</dt><dd>${esc(tx(best,'certs')||t('askCert'))}</dd><dt>${esc(t('rDel'))}</dt><dd>${esc(tx(best,'delivery')||'–')}</dd></dl>
  ${link?`<p><a class="go" style="display:inline-block;text-decoration:none" href="${esc(link)}" target="_blank" rel="noopener">${esc(t('buy'))} ↗</a></p>`:''}
  <p class="meta">${esc(t('others'))}</p><div class="alt">${others.map(p=>`<button type="button" data-alt="${esc(p.id)}"><b>${esc(p.name)}</b><br><span class="meta">${esc(tx(p,'price'))}</span></button>`).join('')}</div>
  <p class="note2">${esc(t('note2'))}</p></div></div>`;
}
function recommend(scroll){const r=ranked();if(!r.length){$('result').innerHTML=`<p class="empty">${esc(t('noProducts'))}</p>`;return}
  if(!scroll&&shown&&shown.titleKey==='picked'){const p=r.find(x=>x.id===shown.id);if(p){showProduct(p,r.filter(x=>x!==p).slice(0,3),'picked');return}}
  showProduct(r[0],r.slice(1,4),'best');if(scroll)$('result').scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}
$('result').addEventListener('click',e=>{const b=e.target.closest('[data-alt]');if(!b)return;const r=ranked();const p=r.find(x=>x.id===b.dataset.alt);if(p)showProduct(p,r.filter(x=>x!==p).slice(0,3),'picked')});
const CAPS=['jar','kerek','kez','beszel','programoz','berel','keszlet'];
const ICON={
jar:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle class="f" cx="12" cy="4" r="2.2"/><path d="M12 6.5v6.5M8 9.5h8"/><path class="la" d="M12 13l-2 8"/><path class="lb" d="M12 13l2 8"/></svg>',
kerek:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle class="f" cx="12" cy="3.5" r="2"/><path d="M12 5.5v3M8 7.5h8M9 8.5h6v2H9z"/><g class="wh"><circle cx="12" cy="13" r="0"/></g><circle cx="12" cy="16" r="5"/><g class="wh" style="transform-origin:12px 16px"><path d="M12 11.5v9M7.5 16h9"/></g></svg>',
kez:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 13v4a5 5 0 0 0 5 5h2a5 5 0 0 0 5-5v-6"/><path class="fg" d="M8 13V5"/><path class="fg fg2" d="M11 12V3"/><path class="fg fg3" d="M14 12V4"/><path class="fg" d="M17 12V6"/><path d="M6 13l-2-3"/></svg>',
beszel:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H10l-5 4v-4H4z"/><circle class="f d1" cx="8.5" cy="10.5" r="1.3"/><circle class="f d2" cx="12" cy="10.5" r="1.3"/><circle class="f d3" cx="15.5" cy="10.5" r="1.3"/></svg>',
programoz:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/><path class="cur" d="M13 6l-2 12"/></svg>',
berel:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path class="cur" d="M8.5 15l2.5 2.5 4.5-5"/></svg>',
keszlet:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><g class="bx"><path d="M4 8l8-4 8 4v9l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v9"/></g></svg>'};
const capsOf=p=>{const c=new Set(p.caps||[]);if(p.dev)c.add('programoz');if(p.rent)c.add('berel');if(p.fast)c.add('keszlet');return c};
const STAT=['kaphato','elorendel','berel','pilot','proto'],SKILLS=['valogat','szerel','hajtogat','lepcso','fut','ugrik','feall'];
const RF={caps:new Set(),stat:new Set(),skills:new Set(),bud:'any',sort:'price',country:'any',size:'any'},CMP=new Set();
const pCountry=p=>{const a=byId()[p.maker];return a?tx(a,'country'):''};
const pH=p=>+(p.hNum||p.heightCm)||0;
function rInit(){
  $('robotok').addEventListener('click',e=>{if(e.target.closest('[data-rall]')){RF.all=true;renderRobots();return}const ar=e.target.closest('[data-rs]');if(ar){const g=$('rgrid');g.scrollBy({left:(+ar.dataset.rs)*g.clientWidth*.9,behavior:reduce?'auto':'smooth'})}});
  $('cmpadd').addEventListener('change',e=>{const v=e.target.value.trim().toLowerCase();const p=(S.products||[]).find(x=>x.name.toLowerCase()===v);if(p&&CMP.size<4){CMP.add(p.id);e.target.value='';renderRobots();$('rcmp').scrollIntoView({behavior:reduce?'auto':'smooth',block:'nearest'})}});
  $('robotok').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b||b.disabled)return;const S2=RF[b.dataset.g],k=b.dataset.k;S2.has(k)?S2.delete(k):S2.add(k);renderRobots()});
  $('rcountry').addEventListener('change',e=>{RF.country=e.target.value;renderRobots()});
  $('rsize').addEventListener('change',e=>{RF.size=e.target.value;renderRobots()});
  $('rbud').addEventListener('change',e=>{RF.bud=e.target.value;renderRobots()});
  $('rsort').addEventListener('change',e=>{RF.sort=e.target.value;renderRobots()});
  $('robotok').addEventListener('click',e=>{const b=e.target.closest('[data-cmp]');if(!b)return;const id=b.dataset.cmp;if(CMP.has(id))CMP.delete(id);else if(CMP.size<4)CMP.add(id);renderRobots()});
}
function rMatch(p,g){const c=capsOf(p);if(g!=='caps')for(const k of RF.caps)if(!c.has(k))return false;
  if(g!=='skills'){const s=new Set(p.skills||[]);for(const k of RF.skills)if(!s.has(k))return false}
  if(g!=='stat'&&RF.stat.size&&!RF.stat.has(p.status||'kaphato'))return false;
  if(RF.bud!=='any'&&(!(+p.priceUsd)||+p.priceUsd>+RF.bud))return false;
  if(RF.country!=='any'&&pCountry(p)!==RF.country)return false;
  if(RF.size==='kicsi'&&!(pH(p)&&pH(p)<140))return false;if(RF.size==='felnott'&&!(pH(p)>=150))return false;
  return true}
const chip=(g,k,label,icon,n,on)=>`<button type="button" class="cap" data-g="${g}" data-k="${k}" aria-pressed="${on}"${n||on?'':' disabled'}>${icon||''}<span>${esc(label)}</span><span class="n">${n}</span></button>`;
function renderRobots(){
  const P=S.products||[];const m=byId();const CL=t('capL');
  $('capf').innerHTML=CAPS.map(k=>chip('caps',k,CL[k],ICON[k],P.filter(p=>rMatch(p,'caps')&&capsOf(p).has(k)&&[...RF.caps].every(x=>capsOf(p).has(x))).length,RF.caps.has(k))).join('');
  const SL=t('statL');$('statf').innerHTML=STAT.map(k=>chip('stat',k,SL[k],'',P.filter(p=>rMatch(p,'stat')&&(p.status||'kaphato')===k).length,RF.stat.has(k))).join('');
  const KL=t('skillL');const sk=SKILLS.filter(k=>P.some(p=>(p.skills||[]).includes(k)));$('skillf').innerHTML=sk.length?`<span class="meta">${esc(t('fSkills'))}</span>`+sk.map(k=>chip('skills',k,KL[k],'',P.filter(p=>rMatch(p,'skills')&&(p.skills||[]).includes(k)&&[...RF.skills].every(x=>(p.skills||[]).includes(x))).length,RF.skills.has(k))).join(''):'';
  const cs=[...new Set(P.map(pCountry).filter(Boolean))].sort((x,y)=>x.localeCompare(y,LANG));if(RF.country!=='any'&&!cs.includes(RF.country))RF.country='any';
  $('rcountry').innerHTML=`<option value="any">${esc(t('fAll'))}</option>`+cs.map(c=>`<option${RF.country===c?' selected':''}>${esc(c)}</option>`).join('');
  $('rsize').innerHTML=[['any',t('fAll')],['kicsi',t('szKicsi')],['felnott',t('szFelnott')]].map(([v,l])=>`<option value="${v}"${RF.size===v?' selected':''}>${esc(l)}</option>`).join('');
  const bud=[['any',t('fAny')],['10000','10 000 USD'],['20000','20 000 USD'],['30000','30 000 USD'],['50000','50 000 USD']];
  $('rbud').innerHTML=bud.map(([v,l])=>`<option value="${v}"${RF.bud===v?' selected':''}>${esc(l)}</option>`).join('');
  $('rsort').innerHTML=[['price',t('sPrice')],['height',t('sHeight')],['weight',t('sWeight')],['year',t('sYear')],['name',t('sName')]].map(([v,l])=>`<option value="${v}"${RF.sort===v?' selected':''}>${esc(l)}</option>`).join('');
  const key={price:p=>+p.priceUsd||1e12,height:p=>pH(p),weight:p=>+p.weightKg||0,year:p=>-(+p.year||0)}[RF.sort];
  const L=P.filter(p=>rMatch(p)).sort(RF.sort==='name'?(a,b)=>a.name.localeCompare(b.name):(a,b)=>key(a)-key(b));
  $('rcount').textContent=t('results').replace('{n}',L.length);
  const anyF=RF.caps.size||RF.stat.size||RF.skills.size||RF.bud!=='any'||RF.country!=='any'||RF.size!=='any';const full=L.length;const Lv=(!anyF&&!RF.all)?L.slice(0,12):L;
  $('rgrid').innerHTML=Lv.length?Lv.map(p=>{const c=capsOf(p);const on=CMP.has(p.id);return`<article class="rc${on?' sel':''}"><div class="fig">${window.BOR_WIX&&safe(p.img)?`<img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.innerHTML=''"><small class="cred">${esc(p.imgCredit||'')}</small>`:silhouette(p)}</div><h3>${esc(p.name)}</h3><div class="meta">${esc([m[p.maker]?.name||p.maker,p.heightCm?tx(p,'heightCm')+' cm':'',p.weightKg&&p.weightKg!=='–'?tx(p,'weightKg')+' kg':''].filter(Boolean).join(' · '))}</div><div class="pr">${esc(tx(p,'price')||t('noPrice'))}</div><div><span class="st st-${esc(p.status||'kaphato')}">${esc(t('statL')[p.status||'kaphato'])}</span>${p.year?` <span class="meta">· ${esc(p.year)}</span>`:''}</div><div class="mini" aria-label="${esc([...c].map(k=>CL[k]).join(', '))}">${CAPS.filter(k=>c.has(k)).map(k=>`<span title="${esc(CL[k])}">${ICON[k]}</span>`).join('')}</div><div class="act"><button type="button" class="btn2" data-cmp="${esc(p.id)}" aria-pressed="${on}">${esc(on?t('inCompare'):t('compare'))}</button>${(()=>{const sale=['kaphato','elorendel','berel'].includes(p.status||'kaphato');const u=safe(p.buy)||safe((m[p.maker]||{}).web);return u?`<a class="btn2" href="${esc(u)}" target="_blank" rel="noopener">${esc(sale&&safe(p.buy)?t('rShop'):t('rMakerSite'))} ↗</a>`:''})()}</div></article>`}).join('')+(Lv.length<full?`<button type="button" class="rc rmore" data-rall="1"><b>${esc(t('showAll').replace('{n}',full))}</b><span class="meta">${esc(t('showAllHint'))}</span></button>`:''):`<p class="empty">${esc(t('noMatch'))}</p>`;$('rgrid').scrollLeft=0;
  $('cmplist').innerHTML=[...P].sort((x,y)=>x.name.localeCompare(y.name)).map(p=>`<option value="${esc(p.name)}"></option>`).join('');$('cmpadd').placeholder=t('cmpAdd');
  const C=P.filter(p=>CMP.has(p.id));
  if(C.length<2){$('rcmp').innerHTML=C.length?`<p class="meta" style="margin-top:16px">${esc(t('pickMore'))}</p>`:'';return}
  const minP=Math.min(...C.map(p=>+p.priceUsd||Infinity)),maxH=Math.max(...C.map(p=>+(p.hNum||p.heightCm)||0));const th=t('cmpTh');
  const row=(l,f)=>`<tr><th>${esc(l)}</th>${C.map(p=>`<td>${f(p)}</td>`).join('')}</tr>`;
  $('rcmp').innerHTML=`<div class="cmpw"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><h3>${esc(t('cmpTitle'))}</h3><button type="button" class="btn2" id="rclr">${esc(t('clear'))}</button></div><div class="scroll" style="display:block"><table><thead><tr><th></th>${C.map(p=>`<th><div class="fig">${silhouette(p)}</div><b>${esc(p.name)}</b></th>`).join('')}</tr></thead><tbody>
  ${row(th[1],p=>esc(m[p.maker]?.name||p.maker))}${row(th[6],p=>`<span class="${+p.priceUsd===minP?'best':''}">${esc(tx(p,'price'))}</span>`)}${row(th[2],p=>`<span class="${+(p.hNum||p.heightCm)===maxH?'best':''}">${esc(tx(p,'heightCm'))} cm</span>`)}${row(th[3],p=>esc(tx(p,'weightKg'))+' kg')}${row(th[4],p=>esc(tx(p,'dof')||'–'))}${row(th[5],p=>esc(tx(p,'runtime')||'–'))}${row(th[7],p=>esc(tx(p,'useText')))}
  ${CAPS.map(k=>row(CL[k],p=>capsOf(p).has(k)?'<span class="best">✓</span>':'–')).join('')}
  ${row(th[8],p=>esc(reg(p,'avail','am')||'–'))}${row(th[9],p=>esc(reg(p,'avail','eu')||'–'))}${row(th[10],p=>esc(tx(p,'delivery')||'–'))}
  ${row('',p=>safe(p.buy)?`<a class="btn2" href="${esc(p.buy)}" target="_blank" rel="noopener">${esc(t('rShop'))} ↗</a>`:'')}</tbody></table></div><a class="go roicmp" href="${waOffer(C)}" target="_blank" rel="noopener">${esc(t('roiLeadH'))} · WhatsApp ↗</a></div>`;
  $('rclr').onclick=()=>{CMP.clear();renderRobots()};
}
function renderCmp(){
  const P=[...(S.products||[])].sort((a,b)=>(+a.priceUsd||0)-(+b.priceUsd||0));const m=byId();const th=t('cmpTh');
  $('cmp').innerHTML=P.length?`<thead><tr>${th.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${P.map(p=>`<tr><td>${safe(p.buy)?`<a href="${esc(p.buy)}" target="_blank" rel="noopener"><b>${esc(p.name)}</b></a>`:`<b>${esc(p.name)}</b>`}</td><td>${esc(m[p.maker]?.name||p.maker)}</td><td class="n">${esc(tx(p,'heightCm'))} cm</td><td class="n">${esc(tx(p,'weightKg'))} kg</td><td class="n">${esc(tx(p,'dof')||'–')}</td><td>${esc(tx(p,'runtime')||'–')}</td><td class="p">${esc(tx(p,'price'))}</td><td>${esc(tx(p,'useText'))}</td><td>${esc(reg(p,'avail','am')||'–')}</td><td>${esc(reg(p,'avail','eu')||'–')}</td><td>${esc(tx(p,'delivery')||'–')}</td></tr>`).join('')}</tbody>`:`<tbody><tr><td class="empty">${esc(t('noProducts'))}</td></tr></tbody>`;
}

const FCOL={ubtech:'#6fa0ea',unitree:'#d8bd7a'};
const fv=(co,p,m)=>{const r=(S.fin||[]).find(x=>x.co===co&&x.period===p&&x.metric===m);return r?r.value:null};
const fnum=(v,d=0)=>new Intl.NumberFormat(LOC[LANG],{maximumFractionDigits:d,minimumFractionDigits:d}).format(v);
function fChart(title,metric,years,unit,opts={}){
  const cos=['ubtech','unitree'];const W=520,H=230,L=58,B=30,T=14,cw=W-L-12,ch=H-B-T;
  const vals=[];years.forEach(y=>cos.forEach(c=>{const v=fv(c,y,metric);if(v!=null)vals.push(v)}));if(!vals.length)return'';
  const mx=Math.max(0,...vals),mn=Math.min(0,...vals);const span=(mx-mn)||1;const Y=v=>T+(mx-v)/span*ch;const gw=cw/years.length,bw=Math.min(34,gw/3);
  const ticks=[mn,0,mx].filter((v,i,a)=>a.indexOf(v)===i);
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}">`;
  ticks.forEach(v=>{s+=`<line x1="${L}" x2="${W-12}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v===0?'#6b5c3c':'#2b2822'}"/><text x="${L-8}" y="${Y(v)+4}" fill="#a7a196" font-size="11" text-anchor="end" font-family="Inter">${esc(fnum(v))}${unit==='%'?'%':''}</text>`});
  years.forEach((y,i)=>{const cx=L+gw*i+gw/2;cos.forEach((c,j)=>{const v=fv(c,y,metric);if(v==null)return;const x=cx+(j-1)*bw+ (j===0?-2:2);const y0=Y(Math.max(0,v)),h=Math.abs(Y(v)-Y(0));
    s+=`<rect x="${x}" y="${y0}" width="${bw}" height="${Math.max(1,h)}" rx="3" fill="${FCOL[c]}"><title>${esc(c==='ubtech'?'UBTech':'Unitree')} ${esc(y)}: ${esc(fnum(v,unit==='%'?1:0))}${unit==='%'?'%':' M CNY'}</title></rect><text x="${x+bw/2}" y="${v>=0?y0-4:y0+h-6}" fill="${v>=0?'#f3efe6':'#000'}" font-size="10.5" text-anchor="middle" font-family="Inter">${esc(fnum(v,unit==='%'?1:0))}</text>`});
    s+=`<text x="${cx}" y="${H-10}" fill="#a7a196" font-size="12" text-anchor="middle" font-family="Inter">${esc(y)}</text>`});
  return`<div class="fchart"><h3>${esc(title)}</h3><div class="leg"><span><i style="background:${FCOL.ubtech}"></i>UBTech</span><span><i style="background:${FCOL.unitree}"></i>Unitree</span></div>${s}</svg></div>`;
}
function renderFin(){
  if(!S.fin||!S.fin.length){$('fcards').innerHTML='';$('fcharts').innerHTML='';return}
  const card=(name,per,items)=>`<div class="fc"><p class="eyebrow">${esc(per)}</p><h3>${esc(name)}</h3><div class="kv">${items.map(([l,v,c])=>`<div><b class="${c||''}">${v}</b><span>${esc(l)}</span></div>`).join('')}</div></div>`;
  const ub=card('UBTech Robotics · 9880.HK',t('finH1'),[[t('fRev'),fnum(fv('ubtech','H1 2026','rev'))+' M CNY'],[t('fHrev'),fnum(fv('ubtech','H1 2026','hrev'))+' M CNY · '+fnum(fv('ubtech','H1 2026','units'))+' '+t('fUnits')],[t('fGm'),fnum(fv('ubtech','H1 2026','gm'),1)+'%'],[t('fNp'),fnum(fv('ubtech','H1 2026','np'))+' M CNY','neg']]);
  const ut=card('Unitree Robotics · STAR Market',t('finFY'),[[t('fRev'),fnum(fv('unitree','2025','rev'))+' M CNY'],[t('fHshare'),fnum(fv('unitree','2025','hshare'),1)+'%'],[t('fGm'),fnum(fv('unitree','2025','gm'),1)+'%'],[t('fNp'),'+'+fnum(fv('unitree','2025','np'))+' M CNY','pos']]);
  $('fcards').innerHTML=ub+ut;
  const Y=['2023','2024','2025'];
  $('fcharts').innerHTML=fChart(t('fcRev'),'rev',Y,'M')+fChart(t('fcNp'),'np',Y,'M')+fChart(t('fcGm'),'gm',Y,'%')+fChart(t('fcHs'),'hshare',Y,'%')+`<p class="src" style="grid-column:1/-1">${[...new Set(S.fin.map(r=>r.source).filter(safe))].map((u,i)=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t('source'))} ${i+1}</a>`).join(' · ')}</p>`;
}

/* ---------- profile ---------- */
function openProfile(id){const a=byId()[id];if(!a)return;const m=byId();
  const ties=S.links.filter(l=>(l.from===a.id||l.to===a.id)&&m[l.from===a.id?l.to:l.from]&&!m[l.from===a.id?l.to:l.from].internal);
  const prods=(S.products||[]).filter(p=>p.maker===a.id);const evs=S.events.filter(e=>(e.actors||[]).includes(a.id)).sort((x,y)=>String(y.date).localeCompare(String(x.date)));
  const mets=S.metrics.filter(x=>x.actor===a.id);const w=safe(a.web),l=safe(a.learn);
  $('profBody').innerHTML=`${window.BOR_WIX&&safe(a.logo)?`<a class="plogo" href="${esc(w||a.logo)}" target="_blank" rel="noopener"><img src="${esc(a.logo)}" alt="${esc(a.name)} logo" referrerpolicy="no-referrer"></a>`:''}<p class="eyebrow">${esc(t('profile'))}</p><h2 id="profTitle">${esc(a.name)}</h2><p class="meta">${esc([tx(a,'city'),tx(a,'country')].filter(Boolean).join(', '))}</p>${tags(a)}<p>${esc(tx(a,'desc'))}</p>
  <p class="links">${w?`<a href="${esc(w)}" target="_blank" rel="noopener">${esc(t('web'))} ↗</a>`:''}${l?`<a href="${esc(l)}" target="_blank" rel="noopener">${esc(t('course'))} ↗</a>`:''}<button type="button" class="linkbtn" data-pick="${esc(a.id)}">◎ ${esc(t('showOnMap'))}</button></p>
  ${prods.length?`<h3>${esc(t('profRobots'))}</h3><div class="alt">${prods.map(p=>`<span class="pchip">${window.BOR_WIX&&safe(p.img)?`<img src="${esc(p.img)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}<b>${esc(p.name)}</b> · ${esc(tx(p,'price')||t('noPrice'))}</span>`).join('')}</div>`:''}
  ${mets.length?`<h3>${esc(t('numbers'))}</h3>${mets.map(x=>`<div class="tie"><span>${esc(tx(x,'label'))} (${esc(tx(x,'period'))})</span><b style="margin-left:auto">${fmt(x.value,tx(x,'unit'))}</b></div>`).join('')}`:''}
  ${ties.length?`<h3>${esc(t('ties'))}</h3>${ties.map(k=>{const o=m[k.from===a.id?k.to:k.from];return`<div class="tie"><span>${esc(tx(k,'label'))}</span><button class="linkbtn" data-prof="${esc(o.id)}" style="margin-left:auto">${esc(o.name)}</button></div>`}).join('')}`:''}
  ${evs.length?`<h3>${esc(t('news'))}</h3>${evs.map(e=>`<div class="tie"><span>${esc(e.date)}</span><span>${safe(e.url)?`<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(tx(e,'title'))}</a>`:esc(tx(e,'title'))}</span></div>`).join('')}`:''}
  <p class="note2">${esc(t('profNote'))}</p>`;
  const d=$('prof');if(!d.open)d.showModal();d.scrollTop=0}
document.addEventListener('click',e=>{const b=e.target.closest('[data-prof]');if(b){e.preventDefault();openProfile(b.dataset.prof)}});
$('prof').addEventListener('click',e=>{if(e.target.id==='prof'||e.target.closest('#profClose'))$('prof').close();if(e.target.closest('[data-pick]'))$('prof').close()});

/* ---------- collapsible sections + show more ---------- */
const COLL=new Set(['kalibral','forrasok']),MORE=new Set();var MOBC=false,OPENS=new Set();try{MOBC=!(window.BOR_PAGE||new URLSearchParams(location.search).get('page'))}catch(e){}
{const _d=COLL.delete.bind(COLL),_a=COLL.add.bind(COLL),_h=COLL.has.bind(COLL);COLL.delete=id=>{OPENS.add(id);return _d(id)};COLL.add=id=>{OPENS.delete(id);return _a(id)};COLL.has=id=>MOBC?!OPENS.has(id):_h(id)}
function applyColl(){document.querySelectorAll('section.sec').forEach(sec=>{const h=sec.querySelector('h2');if(!h)return;let b=h.querySelector('.tog');if(!b){b=document.createElement('button');b.type='button';b.className='tog';h.append(b);b.addEventListener('click',()=>{COLL.has(sec.id)?COLL.delete(sec.id):COLL.add(sec.id);applyColl()})}
  const c=COLL.has(sec.id);sec.classList.toggle('collapsed',c);b.setAttribute('aria-expanded',!c);b.setAttribute('aria-label',t(c?'open':'close'));b.textContent=c?'▾':'▴'})}
function limitAll(){
  const L=(box,sel,n,key)=>{if(!box)return;const items=[...box.querySelectorAll(sel)];let btn=box.parentElement.querySelector(`[data-more="${key}"]`);if(btn)btn.remove();
    if(items.length<=n){items.forEach(x=>x.hidden=false);return}const open=MORE.has(key);items.forEach((x,i)=>x.hidden=!open&&i>=n);
    btn=document.createElement('button');btn.type='button';btn.className='more2';btn.dataset.more=key;btn.textContent=open?t('less'):t('moreN').replace('{n}',items.length-n);box.after(btn);
    btn.addEventListener('click',()=>{MORE.has(key)?MORE.delete(key):MORE.add(key);limitAll()})};
  document.querySelectorAll('#rolesecs section').forEach(s=>L(s.querySelector('tbody'),'tr',5,s.id));
  L($('news').querySelector('ul'),'li',5,'news');L($('srcs').querySelector('tbody'),'tr',5,'srcs');L($('gloss'),'details',6,'gloss');L($('tgrid'),'.tc',6,'tgrid');L($('jgrid'),'.tc',6,'jgrid');
}
function renderAll(){renderRoi();renderCo();renderCal();renderJA();renderFin();renderAnat();renderFunding();renderCs();renderJobs();renderTiles();renderDetail();renderKpis();renderSecs();renderRest();renderCmp();renderRobots();drawGlobe();applyColl();limitAll()}

rInit();$('kalOpen').addEventListener('click',()=>{COLL.delete('kalibral');applyColl()});applyStatic();renderQuiz();renderAll();initGlobe();
(async()=>{
  if(window.BOR_SNAPSHOT){Object.assign(S,window.BOR_SNAPSHOT);renderAll();return}
  if(window.BOR_WIX){let pend=0;const sched=()=>{if(pend)return;pend=requestAnimationFrame(()=>{pend=0;renderAll()})};window.borApply=(k,docs)=>{if(k==='meta'){S.meta=docs[0]||null}else if(docs.length)S[k]=withTr(k,docs);dbState='';sched()};window.borFail=(k,e)=>{ERR.push(k+': '+(e&&e.message||'error'));sched()};return}
  let db=null;try{db=window.claude?await window.claude.use('db'):null}catch(e){db=null}
  if(!db){dbState='dbNo';renderRest();return}
  let got=false;const tm=setTimeout(()=>{if(!got){dbState='dbSlow';renderRest()}},10000);
  let pend=0;const sched=()=>{if(pend)return;pend=requestAnimationFrame(()=>{pend=0;renderAll()})};
  for(const k of ['actors','links','metrics','events','glossary','sources','products','fin','csemege','careers','funding']){
    db.collection(k).onSnapshot(s=>{got=true;clearTimeout(tm);dbState='';if(s.size>0){const dbd=s.docs.map(d=>({id:d.id,...d.data()}));const ids=new Set(dbd.map(d=>d.id));const nm=d=>String(d.term||d.name||'').toLowerCase();const names=new Set(dbd.map(nm).filter(Boolean));const extra=(SEED&&Array.isArray(SEED[k]))?SEED[k].filter(d=>!ids.has(d.id)&&!(nm(d)&&names.has(nm(d)))):[];S[k]=withTr(k,[...dbd,...extra])}sched()},e=>{clearTimeout(tm);ERR.push(k+': '+(e&&e.code||'error'));sched()});
  }
  db.doc('meta/info').onSnapshot(s=>{if(s.exists){const d=s.data();S.meta=(!d.tr&&SEED&&SEED.meta&&SEED.meta.note===d.note)?{...d,tr:SEED.meta.tr}:d};sched()},e=>{ERR.push('meta: '+(e&&e.code||'error'));sched()});
})();

var CSF;
function cap1(s){return s[0].toUpperCase()+s.slice(1)}// s[0].toUpperCase()+s.slice(1);
function renderCs(){const box=$('tgrid');if(!box)return;const CSV=['igaz','reszben','vitatott','kamu'],CSK=['hely','esemeny','video'];CSF=CSF||'all';
  $('csf').innerHTML=['all',...CSV,...CSK].map(k=>`<button type="button" class="cap${CSF===k?' on':''}" data-cs="${k}">${esc(k==='all'?t('vAll'):CSV.includes(k)?t('v'+cap1(k)):t('k'+cap1(k)))}</button>`).join('');
  const it=(S.csemege||[]).filter(x=>CSF==='all'||x.verdict===CSF||x.kind===CSF).sort((a,b)=>b.date.localeCompare(a.date));
  let host='';box.innerHTML=it.map(x=>{try{host=new URL(x.url).hostname.replace(/^www\./,'')}catch(e){host=''}
    return `<article class="tc"><div class="tch"><span class="vd vd-${x.verdict}">${esc(t('v'+cap1(x.verdict)))}</span><span class="tk">${esc(t('k'+cap1(x.kind)))}</span><span class="td">${esc(x.date)}</span></div><h3>${esc(tx(x,'title'))}</h3><p class="tpl">${esc(tx(x,'place'))}</p><p>${esc(tx(x,'summary'))}</p><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(t('csSrc'))}: ${esc(host)} ↗</a>${x.video?`<a href="${esc(x.video)}" target="_blank" rel="noopener" style="padding-top:0">▶ ${esc(x.platform||'video')} ↗</a>`:''}</article>`}).join('');}
document.addEventListener('click',e=>{const b=e.target.closest('[data-cs]');if(!b)return;CSF=b.dataset.cs;renderCs();limitAll()});

function renderJobs(){const box=$('jgrid');if(!box)return;const m=byId();
  const CN=t('jbCountries'),WK=['onsite','hybrid','remote'],KD=['technikus','operator','mernok','ai','uzlet'];
  const all=S.careers||[];const cs=[...new Set(all.map(j=>j.country).filter(Boolean))];
  $('jcountry').innerHTML=`<option value="">${esc(t('jbGlobal'))}</option>`+cs.map(c=>`<option value="${esc(c)}"${JF.country===c?' selected':''}>${esc(CN[c]||c.toUpperCase())}</option>`).join('');
  $('jwork').innerHTML=WK.map(w=>`<button type="button" class="cap" aria-pressed="${JF.work.has(w)}" data-jw="${w}">${esc(t('jw_'+w))} <span class="n">${all.filter(j=>(j.workplace||'onsite')===w).length}</span></button>`).join('');
  $('jkind').innerHTML=KD.filter(k=>all.some(j=>(j.kind||'technikus')===k)).map(k=>`<button type="button" class="cap" aria-pressed="${JF.kind.has(k)}" data-jk="${k}">${esc(t('k'+k[0].toUpperCase()+k.slice(1)))}</button>`).join('');
  const J=all.filter(j=>(!JF.country||j.country===JF.country)&&(!JF.work.size||JF.work.has(j.workplace||'onsite'))&&(!JF.kind.size||JF.kind.has(j.kind||'technikus'))).sort((x,y)=>String(y.seen).localeCompare(String(x.seen)));
  box.innerHTML=J.map(j=>{const a=m[j.actor];const k=j.kind||'technikus';return `<article class="tc"><div class="tch"><span class="vd vd-igaz">${esc(t('k'+k[0].toUpperCase()+k.slice(1)))}</span><span class="tk">${esc(tx(j,'place'))} · ${esc(t('jw_'+(j.workplace||'onsite')))}</span>${j.pay?`<span class="td">${esc(j.pay)}</span>`:''}</div><h3>${esc(tx(j,'title'))}</h3><p class="tpl">${a?`<button type="button" class="linkbtn" data-prof="${esc(a.id)}">${esc(a.name)}</button>`:esc(j.company)}</p><p>${esc(tx(j,'summary'))}</p>${safe(j.url)?`<a href="${esc(j.url)}" target="_blank" rel="noopener">${esc(t('jbApply'))} ↗</a>`:''}</article>`}).join('');
  const Lr=S.actors.filter(a=>!a.internal&&(a.roles||[]).includes('oktatas')&&safe(a.learn));
  $('jlearn').innerHTML=Lr.map(a=>`<a class="cap" href="${esc(a.learn)}" target="_blank" rel="noopener">${esc(a.name)} ↗</a>`).join('')+`<a class="cap" href="${pageHref('kepzesek')}" style="border-color:var(--acc)">${esc(t('coNav'))} (${(S.courses||[]).length}) ↓</a><a class="cap" href="#oktatas">${esc(t('secs').oktatas[0])} ↓</a>`;
}
async function borExport(){const out={exportedAt:new Date().toISOString()};for(const k of ['actors','links','metrics','events','glossary','sources','products','fin','csemege','careers'])out[k]=S[k]||[];out.meta=S.meta;
  const txt=JSON.stringify(out);const ta=$('expOut');ta.hidden=false;ta.value=txt;$('expBtn').textContent=t('expDone');
  try{const dl=window.claude?await window.claude.use('downloads'):null;if(dl)await dl.save({filename:'bestofrobots-data.json',data:txt})}catch(e){}}
$('expBtn').addEventListener('click',borExport);

document.addEventListener('click',e=>{const g=e.target.closest('[data-gc]');if(g){GF.cat=g.dataset.gc;renderRest();return}
  const w=e.target.closest('[data-jw]');if(w){const k=w.dataset.jw;JF.work.has(k)?JF.work.delete(k):JF.work.add(k);renderJobs();limitAll();return}
  const k=e.target.closest('[data-jk]');if(k){const v=k.dataset.jk;JF.kind.has(v)?JF.kind.delete(v):JF.kind.add(v);renderJobs();limitAll();return}
  const tl=e.target.closest('[data-tile]');if(tl){const id=tl.dataset.tile;if(id==='anatomia'||id==='kepzesek'||id==='roi'){location.href=pageHref(id);return}if(id==='reports'){location.href='/reports'+(LANG==='hu'?'':'-'+LANG);return}if(id==='videos'){location.href='/videos?l='+LANG;return}if(id==='partners'){location.href='/partners?l='+LANG;return}COLL.delete(id);applyColl();const el=$(id);if(el)el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}});
document.addEventListener('input',e=>{if(e.target.id==='gq'){GF.q=e.target.value.trim().toLowerCase();renderRest()}});
document.addEventListener('change',e=>{if(e.target.id==='jcountry'){JF.country=e.target.value;renderJobs();limitAll()}});
function renderTiles(){const box=$('tilegrid');if(!box)return;const N=t('nav');const P=S.products||[];
  const ev=[...S.events].sort((x,y)=>String(y.date).localeCompare(String(x.date)))[0];
  const cs=[...(S.csemege||[])].sort((x,y)=>String(y.date).localeCompare(String(x.date)))[0];
  const jb=[...(S.careers||[])].sort((x,y)=>String(y.seen).localeCompare(String(x.seen)))[0];
  const T2=[
   ['roi',t('roiTileT'),t('roiSub'),'','hot'],
   ['reports',t('rpT'),t('rpS'),'','hot'],
   ['videos',t('vdT'),t('vdS'),'','hot'],
   ['partners',t('paT'),t('paS'),'',''],
   ['karrier',t('jbNav'),t('tJobs').replace('{n}',(S.careers||[]).length),jb?tx(jb,'title')+' · '+(jb.company||''):'','hot'],
   ['robotok',N.robotok,t('tRobots').replace('{n}',P.length).replace('{k}',P.filter(p=>(p.status||'kaphato')==='kaphato').length),'',''],
   ['csemege',t('csNav'),cs?t('v'+cap1(cs.verdict))+':':'',cs?tx(cs,'title'):'','hot'],
   ['oktatas',t('secs').oktatas[0],t('tLearn').replace('{n}',S.actors.filter(a=>!a.internal&&(a.roles||[]).includes('oktatas')).length),'','hot'],
   ['anatomia',t('anNav'),t('tAnat'),'','hot'],
   ['befektetes',t('fuNav'),t('tFund').replace('{n}',(S.funding||[]).length).replace('{s}',(()=>{const b=(S.funding||[]).reduce((x,f)=>x+(f.usdM||0),0)/1000;return LANG==='zh'?(b*10).toFixed(0):b.toFixed(1)})()),'',''],
   ['penzugy',t('finNav'),t('tFin'),'',''],
   ['kepzesek',t('coNav'),t('tCo').replace('{n}',(S.courses||[]).length).replace('{f}',(S.courses||[]).filter(c=>c.cost==='free').length),'','hot'],
   ['naptar',t('calNav'),(()=>{const n=calUp()[0];return n?calDate(n):''})(),(()=>{const n=calUp()[0];return n?n.name+' · '+n.city:''})(),'hot'],
   ['hirek',N.hirek,ev?ev.date:'',ev?tx(ev,'title'):'',''],
   ['szoszedet',N.szoszedet,t('tGloss').replace('{n}',S.glossary.length),'','']];
  box.innerHTML=T2.map(([id,ti,a1,a2,h])=>`<button type="button" class="tile${h?' hot':''}" data-tile="${id}"><span class="tt">${esc(ti)}</span><span class="t1">${esc(a1)}</span>${a2?`<span class="t2">${esc(a2)}</span>`:''}<span class="ta">→</span></button>`).join('')}

function renderFunding(){const box=$('fuT');if(!box)return;const m=byId();const F=S.funding||[];
  const v=LANG==='zh'?'11':'11';$('fuLead').textContent=t('fuLeadT').replace('{v}',v);
  const CN=t('jbCountries');const cs=[...new Set(F.map(f=>f.country))];
  $('fuc').innerHTML=[['',t('vAll')],...cs.map(c=>[c,CN[c]||c])].map(([c,l])=>`<button type="button" class="cap" aria-pressed="${FUC===c}" data-fuc="${c}">${esc(l)}</button>`).join('');
  const L=F.filter(f=>!FUC||f.country===FUC).sort((x,y)=>String(y.date).localeCompare(String(x.date)));
  const amt=f=>(f.flag==='gt'?t('fuGt')+' ':f.flag==='upto'?t('fuUpto')+' ':'')+fmt(f.amount*1e6,f.cur);
  const co={};L.forEach(f=>{co[f.company]=(co[f.company]||0)+(f.usdM||0)});const top=Object.entries(co).sort((a,b)=>b[1]-a[1]).slice(0,8);const mx=top.length?top[0][1]:1;
  $('fuCo').innerHTML=`<h3>${esc(t('fuCo'))}</h3>`+top.map(([c,u])=>`<div class="row"><span>${esc(c)}</span><span class="track"><span class="fill" style="display:block;width:${Math.max(2,u/mx*100).toFixed(1)}%"></span></span><span class="num">${fmt(u*1e6,'USD')}</span></div>`).join('');
  const inv={};L.forEach(f=>[...(f.lead||[]),...(f.investors||[])].forEach(n=>{inv[n]=(inv[n]||0)+1}));const ti=Object.entries(inv).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,16);
  $('fuInv').innerHTML=`<h3>${esc(t('fuInv'))}</h3><div class="caps" style="margin-top:8px">`+ti.map(([n,c])=>`<span class="cap" style="cursor:default">${esc(n)} <span class="n">${c}</span></span>`).join('')+'</div>';
  const th=t('fuTh');
  box.innerHTML=`<thead><tr>${th.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${L.map(f=>{const a=m[f.actor];return `<tr><td data-l="${esc(th[0])}">${esc(f.date)}</td><td data-l="${esc(th[1])}">${a?`<button type="button" class="linkbtn" data-prof="${esc(a.id)}"><b>${esc(f.company)}</b></button>`:`<b>${esc(f.company)}</b>`}</td><td data-l="${esc(th[2])}">${esc(f.round||'–')}</td><td data-l="${esc(th[3])}">${esc(amt(f))}${f.cur!=='USD'?` <span class="meta">(≈ ${fmt(f.usdM*1e6,'USD')})</span>`:''}</td><td data-l="${esc(th[4])}">${f.valuation?fmt(f.valuation*1e6,'USD'):'–'}</td><td data-l="${esc(th[5])}">${(f.lead||[]).map(x=>`<b>${esc(x)}</b> (${esc(t('fuLeadMark'))})`).concat((f.investors||[]).map(esc)).join(', ')||'–'}</td><td data-l="${esc(th[6])}">${safe(f.url)?`<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(t('source'))} ↗</a>`:''}</td></tr>`}).join('')}</tbody>`;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-fuc]');if(b){FUC=b.dataset.fuc;renderFunding()}});

function renderAnat(){const box=$('anpanel');if(!box)return;const A=S.anatomy||[];if(!A.length)return;
  if(!A.find(p=>p.id===ANP))ANP=A[0].id;
  $('anparts').innerHTML=A.map(p=>`<button type="button" class="cap" aria-pressed="${p.id===ANP}" data-anp="${p.id}">${esc(tx(p,'title'))}</button>`).join('');
  document.querySelectorAll('#ansvg .ap').forEach(g=>g.classList.toggle('on',g.dataset.part===ANP));
  const p=A.find(x=>x.id===ANP);const G=S.glossary||[];
  const gl=G.filter(g=>(p.gloss||[]).includes(g.id)||(p.glossEn||[]).some(n=>{const e=(g.en||(g.tr&&g.tr.en&&g.tr.en.term)||'').toLowerCase();return e.startsWith(n.toLowerCase())}));
  const P=(S.products||[]).filter(r=>p.robots==='kez'?(r.caps||[]).includes('kez'):p.robots==='lab'?((r.caps||[]).includes('jar')||(r.caps||[]).includes('kerek')):false).filter(r=>['kaphato','elorendel','berel'].includes(r.status||'kaphato')).slice(0,8);
  box.innerHTML=`<h3>${esc(tx(p,'title'))}</h3><p class="anq">${esc(t('anWhat'))}</p><p>${esc(tx(p,'what'))}</p><p class="anq">${esc(t('anSpecs'))}</p><p>${esc(tx(p,'specs'))}</p><p class="anq">${esc(t('anFails'))}</p><p>${esc(tx(p,'fails'))}</p>
  <p class="anq">${esc(t('anLinks'))}</p><div class="caps">${(p.links||[]).map(id=>{const q=A.find(x=>x.id===id);return q?`<button type="button" class="cap" data-anp="${id}">${esc(tx(q,'title'))} →</button>`:''}).join('')}</div>
  ${gl.length?`<p class="anq">${esc(t('anGloss'))}</p><div class="caps">${gl.map(g=>`<button type="button" class="cap" data-gterm="${esc(g.id)}">${esc(tx(g,'term'))}</button>`).join('')}</div>`:''}
  ${P.length?`<p class="anq">${esc(t('anRobots'))}</p><div class="caps">${P.map(r=>`<span class="cap" style="cursor:default">${esc(r.name)}</span>`).join('')}</div>`:''}
  ${supHtml(p.id)}${relHtml(p.kw||[],tx(p,'title'),p.id)}`;renderJoints()}
function flag(c){return c&&c.length===2?String.fromCodePoint(...[...c.toUpperCase()].map(x=>127397+x.charCodeAt(0))):''}
function supHtml(part){const L=(S.suppliers||[]).filter(s=>s.part===part);if(!L.length)return'';const m=byId(),SB=S.supsubs||[];const subs=[...new Set(L.map(s=>s.sub))];
  return `<p class="anq">${esc(t('anSup'))}</p><div class="sup">${subs.map(k=>{const sb=SB.find(x=>x.id===k);return `<div class="supg"><h4>${esc(sb?tx(sb,'label'):k)}</h4><ul>${L.filter(s=>s.sub===k).map(s=>{const a=s.actor&&m[s.actor];return `<li><span class="sfl">${flag(s.country)}</span> ${a?`<button type="button" class="linkbtn" data-prof="${esc(a.id)}">${esc(s.company)}</button>`:`<b>${esc(s.company)}</b>`} – ${esc(tx(s,'text'))}</li>`}).join('')}</ul></div>`}).join('')}</div><p class="anote">${esc(t('anSupNote'))}</p>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-anp]');if(b){ANP=b.dataset.anp;renderAnat();return}
  const g=e.target.closest('#ansvg .ap');if(g){ANP=g.dataset.part;renderAnat();return}
  const gt=e.target.closest('[data-gterm]');if(gt){const G=(S.glossary||[]).find(x=>x.id===gt.dataset.gterm);if(!G)return;GF.cat='';GF.q=String(tx(G,'term')).toLowerCase();const q=$('gq');if(q)q.value=tx(G,'term');COLL.delete('szoszedet');applyColl();renderRest();limitAll();$('szoszedet').scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});setTimeout(()=>{const d=document.querySelector('#gloss details');if(d)d.open=true},300)}});

function renderJA(){const f=$('jalert');if(!f)return;const CN=t('jbCountries');
  const cur=$('jaCountry').value;$('jaCountry').innerHTML=`<option value="">${esc(t('jbGlobal'))}</option>`+Object.entries(CN).sort((x,y)=>x[1].localeCompare(y[1],LANG)).map(([c,l])=>`<option value="${c}"${cur===c?' selected':''}>${esc(l)}</option>`).join('');
  const sel=id=>new Set([...document.querySelectorAll('#'+id+' [aria-pressed=true]')].map(b=>b.dataset.v));const w=sel('jaWork'),k=sel('jaKind');
  $('jaWork').innerHTML=['onsite','hybrid','remote'].map(v=>`<button type="button" class="cap" data-jav="1" data-v="${v}" aria-pressed="${w.has(v)}">${esc(t('jw_'+v))}</button>`).join('');
  $('jaKind').innerHTML=['technikus','operator','mernok','ai','uzlet'].map(v=>`<button type="button" class="cap" data-jav="1" data-v="${v}" aria-pressed="${k.has(v)}">${esc(t('k'+v[0].toUpperCase()+v.slice(1)))}</button>`).join('');}
document.addEventListener('click',e=>{const b=e.target.closest('[data-jav]');if(b)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')});
document.addEventListener('submit',async e=>{if(e.target.id!=='jalert')return;e.preventDefault();const msg=$('jaMsg');
  const email=$('jaEmail').value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){msg.textContent=t('jaBad');return}
  if(!$('jaConsent').checked){msg.textContent=t('jaNoCons');return}
  const pick=id=>[...document.querySelectorAll('#'+id+' [aria-pressed=true]')].map(b=>b.dataset.v);
  const btn=e.target.querySelector('[type=submit]');if(btn)btn.disabled=true;msg.textContent='…';
  try{const r=await fetch((window.BOR_NL||'https://nl.bestofrobots.io')+'/jobs/subscribe',{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({email,lang:LANG,c:$('jaCountry').value,w:pick('jaWork'),k:pick('jaKind'),consentText:t('jaConsent'),hp:''})}).then(r=>r.json());if(!r||!r.ok)throw 0;msg.textContent=t('jaSent');e.target.reset();renderJA()}catch(x){msg.textContent=t('jaErr')}finally{if(btn)btn.disabled=false}});
/* links from the job-alert emails: ?jc=<token> confirms, ?junsub=<token> unsubscribes */
{const q=new URLSearchParams(location.search),jc=q.get('jc'),ju=q.get('junsub');
 if(jc||ju){history.replaceState(null,'',location.pathname+location.hash);const NLU=window.BOR_NL||'https://nl.bestofrobots.io';
  const post=(p,b)=>fetch(NLU+p,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(b)}).then(r=>r.json());
  const toast=h=>{let b=$('nlToast');if(!b){b=document.createElement('div');b.id='nlToast';b.className='nlt';b.setAttribute('role','status');document.body.appendChild(b)}b.innerHTML=h+`<button type="button" class="nlx" aria-label="${esc(t('nlClose'))}">✕</button>`;b.hidden=false;b.querySelector('.nlx').onclick=()=>{b.hidden=true}};
  (async()=>{try{if(jc){const r=await post('/jobs/confirm',{token:jc});if(!r.ok)throw 0;
      if(!r.again){try{if(typeof window.borSubscribe==='function')await window.borSubscribe({email:r.email,country:r.c||'',workplace:r.w||[],kinds:r.k||[],lang:r.lang||LANG,consent:true,consentText:t('jaConsent')})}catch(x){}}
      toast(`<b>${esc(t('jaConfH'))}</b> ${esc(t('jaConfP'))}`);const k=$('karrier');if(k){try{COLL.delete('karrier');applyColl()}catch(x){}k.scrollIntoView({block:'start'})}}
    else{const r=await post('/jobs/unsub',{token:ju});if(!r.ok)throw 0;toast(esc(t('jaUn')))}}catch(x){toast(esc(t('nlBadTok')))}})()}}

function calUp(){const d=new Date().toISOString().slice(0,10);return [...(S.calendar||[])].filter(e=>(e.end||e.start)>=d).sort((x,y)=>x.start.localeCompare(y.start))}
function calDate(e){const f=s=>new Date(s+'T12:00:00Z').toLocaleDateString(LANG==='zh'?'zh-CN':LANG==='es'?'es-MX':LANG==='pt'?'pt-BR':LANG,{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});return e.end&&e.end!==e.start?f(e.start)+' – '+f(e.end):f(e.start)}
function renderCal(){const box=$('calgrid');if(!box)return;const U=calUp(),CN=t('jbCountries'),K=['expo','konf','kutatas','verseny'];
  const cs=[...new Set(U.map(e=>e.country))];$('calc').innerHTML=`<option value="">${esc(t('jbGlobal'))}</option>`+cs.map(c=>`<option value="${c}"${CALC===c?' selected':''}>${esc(CN[c]||c.toUpperCase())}</option>`).join('');
  $('calk').innerHTML=['',...K.filter(k=>U.some(e=>e.kind===k))].map(k=>`<button type="button" class="cap" aria-pressed="${CALK===k}" data-calk="${k}">${esc(k?t('ck_'+k):t('vAll'))}</button>`).join('');
  const L=U.filter(e=>(!CALC||e.country===CALC)&&(!CALK||e.kind===CALK));
  box.innerHTML=L.map(e=>`<article class="tc${e.country==='mx'?' calhot':''}"><div class="tch"><span class="vd vd-igaz">${esc(t('ck_'+e.kind))}</span><span class="td">${esc(calDate(e))}</span></div><h3>${esc(e.name)}</h3><p class="tpl">${flag(e.country)} ${esc(e.city)}, ${esc(CN[e.country]||e.country.toUpperCase())}</p><p>${esc(tx(e,'desc'))}</p>${safe(e.url)?`<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(t('calSite'))} ↗</a>`:''}</article>`).join('')||`<p class="meta">—</p>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-calk]');if(!b)return;CALK=b.dataset.calk;renderCal();limitAll()});
document.addEventListener('change',e=>{if(e.target.id!=='calc')return;CALC=e.target.value;renderCal();limitAll()});

function renderCo(){const box=$('cogrid');if(!box)return;const C=S.courses||[];
  $('coaud').innerHTML=[['',t('vAll')],['uzleti',t('coA_uzleti')],['technikus',t('coA_technikus')],['mernok',t('coA_mernok')]].map(([k,l])=>`<button type="button" class="cap" aria-pressed="${COA===k}" data-coa="${k}">${esc(l)}</button>`).join('');
  $('cofmt').innerHTML=[['',t('vAll')],['online','Online'],['onsite',t('coF_onsite')],['free',t('coFree')],['uni',t('coUni')]].map(([k,l])=>`<button type="button" class="cap" aria-pressed="${COF===k}" data-cof="${k}">${esc(l)}</button>`).join('');
  const L=C.filter(c=>(!COA||(c.aud||[]).includes(COA))&&(!COF||(COF==='free'?c.cost==='free':COF==='uni'?c.cat==='egyetem':COF==='online'?c.fmt==='online':(c.fmt==='onsite'||c.fmt==='hybrid'))));
  box.innerHTML=L.map(c=>`<article class="tc"><div class="tch">${c.fmt?`<span class="vd vd-igaz">${esc(c.fmt==='online'?'Online':c.fmt==='onsite'?t('coF_onsite'):t('coF_hybrid'))}</span>`:''}${c.deg?`<span class="vd vd-reszben">${esc(c.deg)}</span>`:''}${c.cert?`<span class="vd vd-reszben">${esc(t('coCert'))}</span>`:''}<span class="td">${esc(c.cost==='free'?t('coFree'):t('coPaid'))}</span></div><p class="tpl">${flag(c.country)} ${esc(c.provider)}</p><h3>${esc(c.title)}</h3><p>${esc(tx(c,'desc'))}</p>${c.when?`<p class="meta">${esc(c.when)}</p>`:''}<p class="meta">${esc((c.aud||[]).map(x=>t('coA_'+x)).join(' · '))}</p>${safe(c.url)?`<a class="go cogo" href="${esc(c.url)}" target="_blank" rel="noopener">${esc(t('coGo'))} ↗</a>`:''}</article>`).join('')||`<p class="meta">—</p>`}
document.addEventListener('click',e=>{const a=e.target.closest('[data-coa]'),f=e.target.closest('[data-cof]');if(a){COA=a.dataset.coa;renderCo();limitAll()}if(f){COF=f.dataset.cof;renderCo();limitAll()}});

/* ── ROI discovery + calculator ───────────────────────────── */
var ROI,RA,ROI_USE,ROI_STEPS;function roiInit(){if(ROI){return}ROI={step:0,task:'',fte:null,shifts:null,days:null,wage:null,cur:'USD',mode:'',log:[],done:false,busy:false,lead:false,sent:false};
RA={share:{raktar:60,gyar:50,recepcio:70,haztartas:50,rendezveny:0,oktatas:0},robotH:16,integ:20,maint:10,life:5,fx:{USD:1,EUR:0.93,MXN:18,HUF:360,GBP:0.79,CNY:7.2,BRL:5.4,CAD:1.38,JPY:150}};
ROI_USE={raktar:['ipar'],gyar:['ipar'],recepcio:['recepcio'],haztartas:['haztartas'],rendezveny:['rendezveny'],oktatas:['oktatas','kutatas']};
ROI_STEPS=['who','task','fte','shifts','days','wage','mode'];}
function roiQ(k){return t('roiQ_'+k)}
function roiChips(k){
  if(k==='who')return [['biz',t('roiW_biz')],['home',t('roiW_home')]];
  if(k==='task')return ['raktar','gyar','recepcio','haztartas','rendezveny','oktatas'].map(x=>[x,t('roiT_'+x)]);
  if(k==='fte')return [[1,'1'],[2,'2'],[3,'3'],[5,'5'],[10,'10']];
  if(k==='shifts')return [[1,'1'],[2,'2'],[3,'3']];
  if(k==='days')return [1,2,3,4,5,6,7].map(n=>[n,t('roiDayN').replace('{n}',n)]);
  if(k==='mode')return [['buy',t('roiM_buy')],['raas',t('roiM_raas')],['both',t('roiM_both')]];
  return [];
}
function roiAsk(){const k=ROI_STEPS[ROI.step];if(!k){roiFinish();return}ROI.log.push({who:'bot',text:roiQ(k),tr:()=>roiQ(k),k})}
function roiStart(){if(ROI.log.length||ROI.busy)return;roiAsk()}
function roiAnswer(k,v,label){
  const tr=()=>(roiChips(k).find(c=>String(c[0])===String(v))||[0,label])[1];
  if(k==='who'){ROI.path=v;ROI.log.push({who:'me',text:label,tr});if(v==='home'){ROI.log.push({who:'bot',text:t('roiHomeIntro'),tr:()=>t('roiHomeIntro')});return}ROI.step++;if(roiAiOn()){roiAiSend('(The visitor chose: robot for a business / for work. Send the opening and continue the discovery.)',true);return}roiAsk();return}
  if(k==='task')ROI.task=v;else if(k==='mode')ROI.mode=v;else if(k==='wage'){ROI.wage=+v}else ROI[k]=+v;
  ROI.log.push({who:'me',text:label,tr});
  if(k==='task'&&(v==='rendezveny'||v==='oktatas')){ROI.step=ROI_STEPS.length;roiFinish();return}
  ROI.step++;roiAsk();
}
function roiCands(){const uses=ROI_USE[ROI.task]||['ipar'];
  const L=(S.products||[]).filter(p=>p.priceUsd&&['kaphato','elorendel'].includes(p.status||'kaphato')&&(p.uses||[]).some(u=>uses.includes(u))).sort((a,b)=>a.priceUsd-b.priceUsd);
  if(L.length<=3)return L;return [L[0],L[Math.floor(L.length/2)],L[L.length-1]]}
function roiCalc(p){const fx=RA.fx[ROI.cur]||1,share=(RA.share[ROI.task]||0)/100,hShift=8;
  const fte=ROI.fte||1,sh=ROI.shifts||1,days=ROI.days||5,wage=ROI.wage||0;
  const hoursYr=fte*sh*hShift*days*52, laborYr=hoursYr*wage, saveYr=laborYr*share;
  const robots=Math.max(1,Math.ceil(fte*sh*hShift/RA.robotH));
  const price=(p?p.priceUsd:0)*fx, capex=robots*price*(1+RA.integ/100), opexYr=robots*price*RA.maint/100, netYr=saveYr-opexYr;
  const pay=netYr>0&&capex>0?capex/(netYr/12):null, roi5=capex>0?(netYr*RA.life-capex)/capex*100:null, beRent=robots?saveYr/12/robots:0;
  return {hoursYr,laborYr,saveYr,robots,capex,opexYr,netYr,pay,roi5,beRent}}
function fmtC(v){if(v==null||!isFinite(v))return'—';try{return new Intl.NumberFormat(LANG==='zh'?'zh-CN':LANG==='es'?'es-MX':LANG==='pt'?'pt-BR':LANG,{style:'currency',currency:ROI.cur,maximumFractionDigits:0}).format(v)}catch(e){return Math.round(v)+' '+ROI.cur}}
function roiFinish(){ROI.done=true;ROI.jump=ROI.log.length;const C=roiCands();
  if(ROI.task==='rendezveny'||ROI.task==='oktatas'){ROI.log.push({who:'bot',text:t('roiNoLabor'),tr:()=>t('roiNoLabor')})}
  else if(C.length){const c=roiCalc(C[0]),cur=ROI.cur,tr=()=>t('roiSum').replace('{labor}',fmtC(c.laborYr)).replace('{save}',fmtC(c.saveYr)).replace('{n}',c.robots).replace('{rent}',fmtC(c.beRent));ROI.log.push({who:'bot',text:tr(),tr})}
  ROI.log.push({who:'bot',text:t('roiNext'),tr:()=>t('roiNext'),res:1});
}
const WA_NUMBER='523221514600';
const WA_TEXT={hu:'Szia! Személyre szabott ajánlatot kérek ezekre a robotokra: ',en:'Hi! I would like a tailored offer for these robots: ',es:'¡Hola! Quiero una oferta a medida para estos robots: ',de:'Hallo! Ich möchte ein individuelles Angebot für diese Roboter: ',fr:'Bonjour ! Je souhaite une offre personnalisée pour ces robots : ',pt:'Olá! Quero uma oferta personalizada para estes robôs: ',zh:'你好！我想获取以下机器人的定制报价：'};
function waOffer(C){return 'https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent((WA_TEXT[LANG]||WA_TEXT.en)+C.map(p=>p.name).join(', '))}
function roiRes(){const C=roiCands();if(!C.length)return `<p class="meta">${esc(t('roiNoCand'))}</p>`;
  const m=byId();return `<div class="roires">${C.map(p=>{const c=roiCalc(p),labor=!(ROI.task==='rendezveny'||ROI.task==='oktatas');return `<div class="roic">${safe(p.img)?`<img src="${esc(p.img)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`:''}<b>${esc(p.name)}</b><span class="meta">${esc((m[p.maker]||{}).name||'')} · ${fmtC(p.priceUsd*(RA.fx[ROI.cur]||1))}</span>${labor?`<span>${esc(t('roiPay'))}: <b>${c.pay?Math.round(c.pay)+' '+t('roiMo'):'—'}</b></span><span>${esc(t('roiR5'))}: <b>${c.roi5!=null?Math.round(c.roi5)+'%':'—'}</b></span>`:''}${safe(p.buy||p.source)?`<a class="linkbtn" href="${esc(p.buy||p.source)}" target="_blank" rel="noopener">${esc(t('roiMaker'))} ↗</a>`:''}</div>`}).join('')}</div><button type="button" class="go roicmp" data-roicmp="${C.map(p=>p.id).join(',')}">${esc(t('roiCmp'))} →</button>`}
function roiLeadForm(){if(ROI.sent)return `<p class="roiok">${esc(t('roiThanks'))}</p>`;return `<form class="roilead" id="roiLead" novalidate><b>${esc(t('roiLeadH'))}</b><input id="rlName" placeholder="${esc(t('roiLName'))}" autocomplete="name"><input id="rlEmail" type="email" placeholder="E-mail" autocomplete="email"><input id="rlCo" placeholder="${esc(t('roiLCo'))}" autocomplete="organization"><label class="jacons"><input type="checkbox" id="rlOk"> <span>${esc(t('roiLOk'))}</span></label><button class="go" type="submit">${esc(t('roiLGo'))}</button><span class="meta" id="rlMsg" role="status"></span></form>`}
function renderRoi(){roiInit();if(ROI.wage==null&&!ROI.curUser){ROI.cur={hu:'HUF',es:'MXN',pt:'BRL',zh:'CNY',de:'EUR',fr:'EUR'}[LANG]||'USD'}const box=PAGE==='roi'?$('roibox2'):$('roibox');if(!box)return;roiStart();
  ROI.log.forEach(x=>{if(x.tr)x.text=x.tr()});
  if(roiAiOn()&&!ROI.done&&!ROI.busy&&ROI.aiLang&&ROI.aiLang!==LANG&&!ROI.log.some(x=>x.who==='me'&&!x.tr)){ROI.aiLang=LANG;ROI.aiChoices=[];ROI.log=ROI.log.filter(x=>!x.raw);roiAiSend('(The visitor chose: robot for a business / for work. Send the opening and continue the discovery.)',true);return}
  const k=ROI_STEPS[ROI.step],last=ROI.log[ROI.log.length-1];
  const chips=!ROI.done&&ROI.path!=='home'&&k&&k!=='wage'?`<div class="caps roichips">${roiChips(k).map(([v,l])=>`<button type="button" class="cap" data-roi="${k}" data-v="${v}">${esc(l)}</button>`).join('')}</div>`:'';
  const free=!ROI.done&&!ROI.path&&k==='who'&&window.BOR_AI?`<form class="roiwage" id="roiFreeF"><input id="roiFreeT" autocomplete="off" placeholder="${esc(t('roiFreePh'))}"><button class="go" type="submit">→</button></form>`:'';
  const wage=!ROI.done&&ROI.path!=='home'&&k==='wage'?`<form class="roiwage" id="roiWage"><select id="roiCur">${Object.keys(RA.fx).map(c=>`<option${c===ROI.cur?' selected':''}>${c}</option>`).join('')}</select><input id="roiW" type="number" min="0" step="0.5" inputmode="decimal" placeholder="${esc(t('roiWPh'))}"><button class="go" type="submit">→</button></form><p class="meta">${esc(t('roiWHint'))}</p>`:'';
  const ai=roiAiOn()&&!ROI.done?`${(ROI.aiChoices||[]).length?`<div class="caps roichips">${ROI.aiChoices.map(c=>`<button type="button" class="cap" data-roiai="1">${esc(c)}</button>`).join('')}</div>`:''}<form class="roiwage" id="roiAiF"><input id="roiAiT" autocomplete="off" placeholder="${esc(t('roiAiPh'))}"${ROI.busy?' disabled':''}><button class="go" type="submit"${ROI.busy?' disabled':''}>→</button></form>`:'';
  const park=$('kalibral')&&$('kalibral').querySelector('.wrap');['quiz','result'].forEach(id=>{const n=$(id);if(n&&park&&n.parentNode!==park)park.append(n)});
  box.innerHTML=`<div class="roihead"><b>${esc(t('roiTitle'))}</b><span class="meta">${esc(t('roiSub'))}</span></div><div class="roilog" id="roiLog">${ROI.log.map((x,i)=>`<p class="rm ${x.who}"${i===ROI.jump?' id="roiJump"':''}>${esc(x.text)}</p>`).join('')}${ROI.busy?'<p class="rm bot">…</p>':''}${ROI.path==='home'?'<div id="roiQuizSlot"></div>':''}${ROI.done?roiRes()+roiLeadForm():''}</div>${roiAiOn()?ai:chips+free+wage}<div class="roifoot">${ROI.log.length>2?`<button type="button" class="linkbtn" data-roireset="1">${esc(t('roiAgain'))}</button>`:''}${PAGE!=='roi'?`<a class="linkbtn" href="${pageHref('roi')}">${esc(t('roiFull'))} →</a>`:''}</div>`;
  const slot=$('roiQuizSlot');if(slot){slot.append($('quiz'),$('result'))}
  const lg=$('roiLog');if(lg&&!slot){const j=$('roiJump');if(j&&ROI.jump!=null&&!ROI.jumped){lg.scrollTop=j.offsetTop-lg.offsetTop-8;ROI.jumped=1}else if(ROI.jumped){}else lg.scrollTop=lg.scrollHeight}
  renderRoiCalc();}
function renderRoiCalc(){const box=$('roicalc');if(!box||PAGE!=='roi')return;const C=roiCands(),p=C[0],c=roiCalc(p);
  const num=(id,v,lab,suf)=>`<label class="rcf"><span>${esc(lab)}</span><input type="number" data-rc="${id}" value="${v==null?'':v}" min="0" step="any">${suf?`<em>${esc(suf)}</em>`:''}</label>`;
  box.innerHTML=`<h3>${esc(t('roiCalcH'))}</h3><div class="rcgrid">${num('fte',ROI.fte,t('roiF_fte'))}${num('shifts',ROI.shifts,t('roiF_shifts'))}${num('days',ROI.days,t('roiF_days'))}${num('wage',ROI.wage,t('roiF_wage'),ROI.cur+'/h')}${num('share',RA.share[ROI.task]||0,t('roiF_share'),'%')}${num('robotH',RA.robotH,t('roiF_robotH'),'h')}${num('integ',RA.integ,t('roiF_integ'),'%')}${num('maint',RA.maint,t('roiF_maint'),'%')}${num('life',RA.life,t('roiF_life'))}${num('fx',RA.fx[ROI.cur],'1 USD =',ROI.cur)}</div>
  <div class="rcout"><div><span>${esc(t('roiO_labor'))}</span><b>${fmtC(c.laborYr)}</b></div><div><span>${esc(t('roiO_save'))}</span><b>${fmtC(c.saveYr)}</b></div><div><span>${esc(t('roiO_robots'))}</span><b>${c.robots}</b></div><div><span>${esc(t('roiO_capex'))}${p?' ('+esc(p.name)+')':''}</span><b>${fmtC(c.capex)}</b></div><div><span>${esc(t('roiPay'))}</span><b>${c.pay?Math.round(c.pay)+' '+esc(t('roiMo')):'—'}</b></div><div><span>${esc(t('roiO_rent'))}</span><b>${fmtC(c.beRent)}</b></div></div>
  <p class="meta">${esc(t('roiDisc'))}</p>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-roi]');if(b){roiAnswer(b.dataset.roi,b.dataset.v,b.textContent);renderRoi();return}
  if(e.target.closest('[data-roireset]')){QI=0;for(const q in A2)delete A2[q];if($('result'))$('result').innerHTML='';Object.assign(ROI,{jump:null,jumped:0,path:'',ai:undefined,aiChoices:[],busy:false,step:0,task:'',fte:null,shifts:null,days:null,wage:null,mode:'',log:[],done:false,sent:false});renderRoi()}});
document.addEventListener('submit',async e=>{
  if(e.target.id==='roiWage'){e.preventDefault();const v=parseFloat($('roiW').value);ROI.cur=$('roiCur').value;if(!(v>0)){$('roiW').focus();return}roiAnswer('wage',v,v+' '+ROI.cur+'/h');renderRoi();return}
  if(e.target.id==='roiLead'){e.preventDefault();const em=$('rlEmail').value.trim(),msg=$('rlMsg');
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){msg.textContent=t('jaBad');return}if(!$('rlOk').checked){msg.textContent=t('roiLNeedOk');return}
    const c=roiCalc(roiCands()[0]);const d={email:em,name:$('rlName').value.trim().slice(0,80),company:$('rlCo').value.trim().slice(0,120),task:ROI.task,fte:ROI.fte,shifts:ROI.shifts,days:ROI.days,wage:ROI.wage,cur:ROI.cur,mode:ROI.mode,robots:roiCands().map(p=>p.id),payMonths:c.pay?Math.round(c.pay):null,lang:LANG,consent:true,consentText:t('roiLOk'),chat:ROI.log.map(x=>(x.who==='me'?'> ':'')+x.text).join('\n').slice(0,4000)};
    msg.textContent='…';try{if(window.borLead){await window.borLead(d);if(window.BOR_AI){fetch(window.BOR_AI.replace(/borChat$/,'borLead'),{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(d)}).catch(()=>{})}}else{throw new Error('demo')}ROI.sent=true;renderRoi()}catch(err){msg.textContent=window.borLead?t('jaErr'):t('roiDemo')}}});
document.addEventListener('input',e=>{const f=e.target.dataset&&e.target.dataset.rc;if(!f)return;const v=parseFloat(e.target.value);if(!(v>=0))return;
  if(['fte','shifts','days','wage'].includes(f))ROI[f]=v;else if(f==='share')RA.share[ROI.task||'raktar']=v;else if(f==='fx')RA.fx[ROI.cur]=v;else RA[f]=v;
  const el=document.activeElement,id=f;renderRoiCalc();const n=document.querySelector(`[data-rc="${id}"]`);if(n&&el&&el.dataset.rc===id){n.focus();const L=n.value.length;try{n.setSelectionRange(L,L)}catch(_){}}});
/* AI discovery mode: active when window.BOR_AI holds the chat endpoint URL; falls back to the scripted questions on any error */
function roiAiOn(){return !!window.BOR_AI&&ROI.ai!==false&&ROI.path==='biz'}
async function roiAiSend(text,hidden){ROI.busy=true;ROI.aiLang=LANG;if(!hidden)ROI.log.push({who:'me',text});renderRoi();
  const msgs=[];ROI.log.forEach(x=>{if(x.res)return;msgs.push({role:x.who==='me'?'user':'assistant',content:x.raw||x.text})});if(hidden)msgs.push({role:'user',content:text});
  try{const r=await fetch(window.BOR_AI,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({lang:LANG,messages:msgs.slice(-24),sid:ROI.sid||(ROI.sid=Math.random().toString(36).slice(2))})});
    const d=await r.json();if(!d||!d.ok||!d.text)throw new Error(d&&d.code||'bad');
    let t=d.text;ROI.aiChoices=[];
    t=t.replace(/\[CHOICES\]([\s\S]*?)(?:\[\/CHOICES\]|\[\/?C?H?O?I?C?E?S?$|$)/g,(m,c)=>{ROI.aiChoices=c.split('|').map(s=>s.trim()).filter(Boolean).slice(0,6);return''});
    t=t.replace(/\[ROI:(\w+)=([^\]]+)\]/g,(m,k,v)=>{v=v.trim();if(k==='task'&&ROI_USE[v])ROI.task=v;else if(k==='cur'&&RA.fx[v]){ROI.cur=v;ROI.curUser=1}else if(k==='mode')ROI.mode=v;else if(['fte','shifts','days','wage'].includes(k)&&+v>0)ROI[k]=+v;return''});
    const ready=/\[ROI_READY\]/.test(t);t=t.replace(/\[ROI_READY\]/g,'').replace(/\n{3,}/g,'\n\n').trim();
    if(t)ROI.log.push({who:'bot',text:t,raw:d.text});if(ready&&!ROI.done)roiFinish();
  }catch(e){ROI.ai=false;if(!ROI.log.some(x=>x.k&&x.k!=='who')){roiAsk()}}
  ROI.busy=false;renderRoi()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-roiai]');if(b&&!ROI.busy){roiAiSend(b.textContent)}});
document.addEventListener('submit',e=>{if(e.target.id!=='roiAiF')return;e.preventDefault();const i=$('roiAiT'),v=i.value.trim();if(!v||ROI.busy)return;i.value='';roiAiSend(v)});

document.addEventListener('submit',e=>{if(e.target.id!=='roiFreeF')return;e.preventDefault();const v=$('roiFreeT').value.trim();if(!v)return;ROI.path='biz';ROI.step=1;roiAiSend(v)});

function roiCompare(ids){ids=ids.filter(Boolean).slice(0,4);if(PAGE!=='home'&&PAGE!==''){location.href=(window.BOR_WIX?'/':location.pathname)+'?cmp='+ids.join(',')+'#robotok';return}
  CMP.clear();ids.forEach(i=>CMP.add(i));renderRobots();const r=$('rcmp');if(r)r.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-roicmp]');if(b)roiCompare(b.dataset.roicmp.split(','))});
(()=>{try{const c=new URLSearchParams(location.search).get('cmp');if(c){const ids=c.split(',').slice(0,4);setTimeout(()=>{ids.forEach(i=>CMP.add(i));renderRobots();const r=$('rcmp');if(r)r.scrollIntoView({block:'start'})},900)}}catch(e){}})();

document.addEventListener('click',e=>{if(!e.target.closest('#rolesTog'))return;const r=$('roles');r.classList.toggle('open');$('rolesTog').setAttribute('aria-expanded',r.classList.contains('open'))});

// a link like /#robotok opens that section once the page has rendered
{const openHash=d=>{const id=location.hash.slice(1);if(!/^[a-z]+$/.test(id))return;setTimeout(()=>{const el=$(id);if(el&&el.matches('section.sec')){COLL.delete(id);applyColl();el.scrollIntoView({block:'start'})}},d)};openHash(900);addEventListener('hashchange',()=>openHash(0))}
// a link like /es/#a=upv opens that actor's card on the globe (retries until the globe and data are ready)
{const openActor=(n=0)=>{const m=/^#a=([a-z0-9_-]+)$/i.exec(location.hash);if(!m)return;const id=m[1];
  if(byId()[id]&&typeof pick==='function'&&document.getElementById('globe')){pick(id);setTimeout(()=>{const g=$('globe');if(g)g.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})},300);return}
  if(n<40)setTimeout(()=>openActor(n+1),250)};
  openActor();addEventListener('hashchange',()=>openActor())}
document.addEventListener('click',e=>{const m=e.target.closest('a.more');if(!m)return;const f=document.querySelector('#tilegrid [data-tile]');if(!f)return;e.preventDefault();f.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})});
/* ===== Newsletter popup: mobile bottom sheet, desktop centred; double opt-in through the newsletter worker ===== */
{const NLK='bor_nl',NLURL=()=>window.BOR_NL||'https://nl.bestofrobots.io';
const nlGet=()=>{try{return JSON.parse(localStorage.getItem(NLK)||'{}')}catch(e){return {}}};
const nlSet=o=>{try{localStorage.setItem(NLK,JSON.stringify(Object.assign(nlGet(),o)))}catch(e){}};
const NLLIVE=true; /* set to true on launch; until then the popup shows only for visitors who opened the site once with ?nlpreview=1 (?nlpreview=0 turns it off) */
const NLON=(()=>{try{const v=new URLSearchParams(location.search).get('nlpreview');if(v==='1')localStorage.setItem('bor_nl_on','1');if(v==='0')localStorage.removeItem('bor_nl_on');return NLLIVE||localStorage.getItem('bor_nl_on')==='1'}catch(e){return NLLIVE}})();
let nlShown=false,nlBack=null;
const nlPost=(path,body)=>fetch(NLURL()+path,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(body)}).then(r=>r.json());
function nlToast(html){let b=$('nlToast');if(!b){b=document.createElement('div');b.id='nlToast';b.className='nlt';b.setAttribute('role','status');document.body.appendChild(b)}b.innerHTML=html+`<button type="button" class="nlx" aria-label="${esc(t('nlClose'))}">✕</button>`;b.hidden=false;b.querySelector('.nlx').onclick=()=>{b.hidden=true}}
function nlClose(remember){const p=$('nlp');if(!p)return;p.classList.remove('in');setTimeout(()=>p.remove(),reduce?0:260);document.removeEventListener('keydown',nlKey);if(remember)nlSet({closed:Date.now()});if(nlBack&&nlBack.focus)try{nlBack.focus()}catch(e){}}
function nlKey(e){const p=$('nlp');if(!p)return;if(e.key==='Escape'){nlClose(true);return}if(e.key!=='Tab')return;const f=[...p.querySelectorAll('input,button,a[href]')].filter(x=>!x.disabled&&x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
function nlOpen(force){if(nlShown&&!force)return;if(!force&&!NLON)return;const s=nlGet();if(!force&&(s.done||(s.closed&&Date.now()-s.closed<14*864e5)||PAGE==='roi'||$('nlp')))return;nlShown=true;nlBack=document.activeElement;
  const p=document.createElement('div');p.id='nlp';p.className='nlp';p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');p.setAttribute('aria-labelledby','nlH');
  p.innerHTML=`<div class="nlb" data-nlc="1"></div><form class="nlc" id="nlF" novalidate><button type="button" class="nlx" data-nlc="1" aria-label="${esc(t('nlClose'))}">✕</button><span class="nlgrab" aria-hidden="true"></span><p class="eyebrow">${esc(t('nlEye'))}</p><h2 id="nlH">${esc(t('nlH'))}</h2><p class="lead">${esc(t('nlLead'))}</p><label class="jaf"><span>${esc(t('nlEmail'))}</span><input type="email" id="nlE" name="email" autocomplete="email" inputmode="email" required></label><input type="text" id="nlHp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="nlhp"><label class="jacons"><input type="checkbox" id="nlC"><span>${esc(t('nlConsent'))}</span></label><button class="go" type="submit">${esc(t('nlBtn'))}</button><p id="nlM" class="nlm" role="status"></p></form>`;
  document.body.appendChild(p);requestAnimationFrame(()=>p.classList.add('in'));document.addEventListener('keydown',nlKey);setTimeout(()=>{const e=$('nlE');if(e&&!matchMedia('(max-width:700px)').matches)e.focus()},reduce?0:300)}
document.addEventListener('click',e=>{if(e.target.closest('[data-nlc]'))nlClose(true);const o=e.target.closest('[data-nlopen]');if(o){e.preventDefault();nlOpen(true)}});
document.addEventListener('submit',async e=>{if(e.target.id!=='nlF')return;e.preventDefault();const m=$('nlM'),email=$('nlE').value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){m.textContent=t('nlBad');return}
  if(!$('nlC').checked){m.textContent=t('nlNoCons');return}
  const btn=e.target.querySelector('.go');btn.disabled=true;m.textContent='…';
  try{const r=await nlPost('/subscribe',{email,lang:LANG,consentText:t('nlConsent'),hp:$('nlHp').value});if(!r||!r.ok)throw new Error('x');nlSet({done:Date.now()});e.target.innerHTML=`<button type="button" class="nlx" data-nlc="1" aria-label="${esc(t('nlClose'))}">✕</button><h2 id="nlH">✓</h2><p class="lead">${esc(t('nlSent'))}</p>`}
  catch(x){btn.disabled=false;m.textContent=t('nlErr')}});
/* triggers: 30 s, half-way down the page, or (desktop) the mouse leaving through the top; never before 8 s */
const t0=Date.now(),go=()=>{if(Date.now()-t0>=8000)nlOpen(false)};
setTimeout(()=>nlOpen(false),30000);
addEventListener('scroll',()=>{const h=document.documentElement;if(scrollY+innerHeight>=h.scrollHeight*.5)go()},{passive:true});
document.addEventListener('mouseout',e=>{if(e.clientY<=0&&!e.relatedTarget&&matchMedia('(hover:hover)').matches)go()});
/* links from the confirmation / unsubscribe emails: ?nl=<token> or ?unsub=<token> */
const q=new URLSearchParams(location.search),ct=q.get('nl'),ut=q.get('unsub');
if(ct||ut){history.replaceState(null,'',location.pathname+location.hash);nlSet({done:Date.now()});
  (async()=>{try{if(ct){const r=await nlPost('/confirm',{token:ct});if(!r.ok)throw 0;
      const fresh=!nlGet().conf;nlSet({conf:Date.now()});
      try{if(fresh&&typeof window.borSubscribe==='function')await window.borSubscribe({email:r.email,country:'',workplace:[],kinds:['newsletter'],lang:r.lang||LANG,consent:true,consentText:t('nlConsent')})}catch(x){}
      /* straight to the report instead of a toast on the home page */
      let rep=r.report||'/reports';try{const u=new URL(rep,location.origin);if(u.origin===location.origin){location.replace(u.pathname+u.search+u.hash);return}}catch(x){}
      nlToast(`<b>${esc(t('nlOkH'))}</b> ${esc(t('nlOkP'))} <a href="${esc(rep)}">${esc(t('nlRep'))} →</a>`)}
    else{const r=await nlPost('/unsub',{token:ut});if(!r.ok)throw 0;nlToast(esc(t('nlUn')))}}
  catch(x){nlToast(esc(t('nlBadTok')))}})()}}


/* Joint layers + keyword feed (anatomy as a filter) */
var JP='motor';
function kwRe(kw){const w=kw.filter(Boolean).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));return w.length?new RegExp('(^|[^a-z0-9])('+w.join('|')+')([^a-z0-9]|$)','i'):null}
function docTxt(o,f){return f.map(k=>[o[k],...Object.values(o.tr||{}).map(x=>x&&x[k])].filter(Boolean).join(' ')).join(' ')}
function relHtml(kw,label,id){kw=kw||[];const re=kwRe(kw);if(!re&&!id)return'';const m=(o,f)=>(id&&(o.tags||[]).includes(id))||(re&&re.test(docTxt(o,f)+' '+(o.en||'')));
  const news=(S.events||[]).filter(e=>m(e,['title','summary'])).sort((x,y)=>String(y.date).localeCompare(String(x.date))).slice(0,5);
  const jobs=(S.careers||[]).filter(j=>m(j,['title','summary'])).slice(0,4);
  const gl=(S.glossary||[]).filter(g=>m(g,['term','short'])).slice(0,8);
  const cs=(S.csemege||[]).filter(c=>m(c,['title','summary'])).slice(0,3);
  const vids=(S.videos||[]).filter(v=>safe(v.url)&&m(v,['title','summary'])).sort((x,y)=>String(y.date||'').localeCompare(String(x.date||''))).slice(0,4);(S.products||[]).forEach(p=>(p.videos||[]).forEach(v=>{if(re&&re.test(v.title||'')&&vids.length<4)vids.push(v)}));
  const q=encodeURIComponent('humanoid robot '+(kw[0]||label||'')),hl=LANG==='zh'?'zh-CN':LANG==='pt'?'pt-BR':LANG==='es'?'es-419':LANG;
  return `<div class="rel"><p class="anq">${esc(t('relH').replace('{x}',label||kw[0]||''))}</p>
  ${news.length?`<p class="relk">${esc(t('relNews'))}</p><ul class="rellist">${news.map(e=>`<li><span class="meta">${esc(e.date||'')}</span> ${safe(e.url)?`<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(tx(e,'title'))} ↗</a>`:esc(tx(e,'title'))}</li>`).join('')}</ul>`:''}
  ${vids.length?`<p class="relk">${esc(t('relVid'))}</p><ul class="rellist">${vids.map(v=>`<li><a href="${esc(v.url)}" target="_blank" rel="noopener">▶ ${esc(tx(v,'title')||v.title||v.url)}</a></li>`).join('')}</ul>`:''}
  ${jobs.length?`<p class="relk">${esc(t('relJobs'))}</p><ul class="rellist">${jobs.map(j=>`<li>${safe(j.url)?`<a href="${esc(j.url)}" target="_blank" rel="noopener">${esc(tx(j,'title'))} · ${esc(j.company||'')} ↗</a>`:esc(tx(j,'title'))}</li>`).join('')}</ul>`:''}
  ${cs.length?`<p class="relk">${esc(t('relCs'))}</p><ul class="rellist">${cs.map(c=>`<li>${safe(c.url)?`<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(tx(c,'title'))} ↗</a>`:esc(tx(c,'title'))}</li>`).join('')}</ul>`:''}
  ${gl.length?`<p class="relk">${esc(t('relGloss'))}</p><div class="caps">${gl.map(g=>`<button type="button" class="cap" data-gterm="${esc(g.id)}">${esc(tx(g,'term'))}</button>`).join('')}</div>`:''}
  <p class="relk">${esc(t('relWeb'))}</p><div class="caps"><a class="cap" href="https://www.youtube.com/results?search_query=${q}" target="_blank" rel="noopener">▶ YouTube ↗</a><a class="cap" href="https://news.google.com/search?q=${q}&hl=${hl}" target="_blank" rel="noopener">${esc(t('relGn'))} ↗</a></div></div>`}
function renderJoints(){const st=$('jstack'),pn=$('jpanel');if(!st||!pn)return;const J=(S.joints||[]).slice().sort((a,b)=>a.order-b.order);if(!J.length){$('joints').hidden=true;return}$('joints').hidden=false;
  if(!J.find(j=>j.id===JP))JP=J[0].id;
  st.innerHTML=J.map(j=>`<button type="button" class="jl jl-${esc(j.id)}" aria-pressed="${j.id===JP}" data-jl="${esc(j.id)}"><span class="jn">${j.order}</span><span>${esc(tx(j,'title'))}</span></button>`).join('');
  const j=J.find(x=>x.id===JP),m=byId(),SU=(S.suppliers||[]).filter(s=>(j.suppliers||[]).some(n=>s.company.toLowerCase().startsWith(n.toLowerCase())));
  pn.innerHTML=`<h3>${j.order}. ${esc(tx(j,'title'))}</h3><p>${esc(tx(j,'what'))}</p><p class="anq">${esc(t('jtCost'))}</p><p>${esc(tx(j,'cost'))}</p>
  ${SU.length?`<p class="anq">${esc(t('jtSup'))}</p><ul class="rellist">${SU.map(s=>{const a=s.actor&&m[s.actor];return `<li><span class="sfl">${flag(s.country)}</span> ${a?`<button type="button" class="linkbtn" data-prof="${esc(a.id)}">${esc(s.company)}</button>`:`<b>${esc(s.company)}</b>`} – ${esc(tx(s,'text'))}</li>`}).join('')}</ul>`:''}
  ${relHtml(j.kw||[],tx(j,'title'),j.id)}`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-jl]');if(b){JP=b.dataset.jl;renderJoints()}});
/* company popup on the globe: opens next to the picked name (the camera centres on it), closable */
function renderPop(a,w){
  let p=document.getElementById('gpop');
  if(!p){const gw=document.getElementById('gw');if(!gw)return;p=document.createElement('div');p.id='gpop';p.className='gpop';p.setAttribute('role','dialog');p.hidden=true;gw.append(p);
    p.addEventListener('click',e=>{if(e.target.closest('.gpx')){popOpen=false;p.hidden=true;return}
      if(e.target.closest('.gpm')){popOpen=false;p.hidden=true;const d=document.getElementById('detail');if(d)d.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!p.hidden){popOpen=false;p.hidden=true}})}
  if(!a||!popOpen){p.hidden=true;return}
  p.setAttribute('aria-label',a.name);
  p.innerHTML=`<button type="button" class="gpx" aria-label="${esc(t('popClose'))}" title="${esc(t('popClose'))}">×</button><h3>${esc(a.name)}</h3><p class="meta">${esc([tx(a,'city'),tx(a,'country')].filter(Boolean).join(', '))}${a.founded?' · '+esc(t('founded'))+' '+esc(a.founded):''}</p>${tags(a)}<p class="gpd">${esc(tx(a,'desc'))}</p><div class="gpl">${w?`<a href="${esc(w)}" target="_blank" rel="noopener">${esc(t('web'))} ↗</a>`:''}<button type="button" class="gpm">${esc(t('popMore'))}</button></div>`;
  p.hidden=false;
}

}

/* desktop scroll cue: hide once the visitor scrolls, show again back at the top */
(()=>{const c=document.getElementById('scrollcue');if(!c)return;const f=()=>c.classList.toggle('gone',scrollY>120);addEventListener('scroll',f,{passive:true});f();
c.addEventListener('click',e=>{const tg=document.getElementById('tiles');if(tg){e.preventDefault();tg.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}})})();
