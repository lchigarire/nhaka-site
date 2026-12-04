{
/* ================= SETTINGS - edit these ================= */
var CONFIG = {
  SITE_URL: 'https://nhakascholars.org',
  EMAIL: 'info@nhakascholars.org',
  // Google Sheets "Publish to web" CSV links. Leave '' to use the built-in lists.
  OPPORTUNITIES_CSV: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRs8cEcNm4wj9TW0e-r54wyo5QYx3CwI4h0SX-JxABj29GBTlMBkg_AXoKGp4QYd6nWAFHeEsi2MvuI/pub?gid=2060185145&single=true&output=csv',
  MATERIALS_CSV: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRs8cEcNm4wj9TW0e-r54wyo5QYx3CwI4h0SX-JxABj29GBTlMBkg_AXoKGp4QYd6nWAFHeEsi2MvuI/pub?gid=1114514332&single=true&output=csv',
  TRENDING_CSV: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRs8cEcNm4wj9TW0e-r54wyo5QYx3CwI4h0SX-JxABj29GBTlMBkg_AXoKGp4QYd6nWAFHeEsi2MvuI/pub?gid=746147320&single=true&output=csv',
  // Privacy-friendly visitor counts (GoatCounter). Example: 'nhakascholars' for nhakascholars.goatcounter.com
  GOATCOUNTER_CODE: 'nhakascholars',
  // Daily company data, published by the GitHub Action to a public Gist (no deploy needed).
  // Paste the Gist's raw link ending in /raw/companies.json. Leave '' to use data/companies.json.
  COMPANIES_URL: 'https://gist.githubusercontent.com/lchigarire/91f8a29e605458a5ac0974e110161313/raw/companies.json'
};

/* ================= Helpers ================= */
function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function safeUrl(u){u=String(u||'').trim();return /^https?:\/\//i.test(u)?u:'';}
function slug(s){return String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}
function parseCSV(text){
  var rows=[],row=[],f='',q=false;
  for(var i=0;i<text.length;i++){var c=text[i];
    if(q){if(c=='"'){if(text[i+1]=='"'){f+='"';i++;}else q=false;}else f+=c;}
    else if(c=='"')q=true; else if(c==','){row.push(f);f='';}
    else if(c=='\n'||c=='\r'){if(c=='\r'&&text[i+1]=='\n')i++;row.push(f);rows.push(row);row=[];f='';}
    else f+=c;}
  if(f!==''||row.length){row.push(f);rows.push(row);}
  var head=(rows.shift()||[]).map(function(h){return h.trim().toLowerCase();});
  return rows.filter(function(r){return r.some(function(x){return x.trim();});}).map(function(r){var o={};head.forEach(function(h,j){o[h]=(r[j]||'').trim();});return o;});
}
function parseDate(s){s=(s||'').trim();var m=/^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s);if(m)return new Date(+m[1],+m[2]-1,+m[3]);
  m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s);if(m)return new Date(+m[3],+m[2]-1,+m[1]);
  var t=Date.parse(s);return isNaN(t)?null:new Date(t);}
function fmt(d){return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});}
function daysTo(d){var t=new Date();t.setHours(0,0,0,0);return Math.round((d-t)/864e5);}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
function toast(msg){var t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);setTimeout(function(){t.remove();},2200);}
function openModal(title,html){$('modal-title').textContent=title;$('modal-body').innerHTML=html;$('modal').hidden=false;$('modal-close').focus();}
function closeModal(){$('modal').hidden=true;}
$('modal-close').addEventListener('click',closeModal);
$('modal').addEventListener('click',function(e){if(e.target.id==='modal')closeModal();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal();});

/* ================= Sharing ================= */
var SHARES={};
function shareButtons(key,text){SHARES[key]=text;
  return '<a class="btn sm ghost" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(text)+'">WHATSAPP</a><button class="btn sm ghost" type="button" data-copy="'+esc(key)+'">COPY</button>';}
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-copy]');if(!b)return;
  var text=SHARES[b.getAttribute('data-copy')]||'';
  var fallback=function(){openModal('Copy and share','<p class="small dim">Select the text below and copy it.</p><textarea readonly>'+esc(text)+'</textarea>');};
  try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){toast('Copied - paste it into WhatsApp or SMS');},fallback);}else fallback();}catch(err){fallback();}
});

/* ================= Routing ================= */
var PAGES=['home','start','opportunities','materials','academy','careers','officials','search','paper'];
var pendingJump=null;
function route(){
  var k=(location.hash||'#home').slice(1); if(PAGES.indexOf(k)<0)k='home';
  document.querySelectorAll('section.page').forEach(function(s){s.hidden=s.getAttribute('data-page')!==k;});
  document.querySelectorAll('nav.main a').forEach(function(a){if(a.getAttribute('href')==='#'+k)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  if(k==='paper')renderPaper();
  try{if(window.goatcounter&&window.goatcounter.count&&location.hash)window.goatcounter.count({path:'/'+k,title:k});}catch(e){}
  if(pendingJump){var el=$(pendingJump);
    if(!el&&/^car-/.test(pendingJump)){$('car-q').value='';$('car-subj').value='';$('car-field').value='';renderCareers();el=$(pendingJump);}
    if(!el&&/^opp-/.test(pendingJump)){$('opp-q').value='';$('opp-stage').value='';$('opp-country').value='';$('opp-type').value='';renderOpps();el=$(pendingJump);}
    if(!el&&/^gl-/.test(pendingJump)){$('gl-q').value='';renderGlossary();el=$(pendingJump);}
    pendingJump=null;if(el){if(el.tagName==='DETAILS')el.open=true;setTimeout(function(){el.scrollIntoView({block:'start'});},30);return;}}
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
document.addEventListener('click',function(e){
  var j=e.target.closest('[data-jump]');if(!j)return;
  pendingJump=j.getAttribute('data-jump');
  var target=j.getAttribute('href')||'#home';
  if(location.hash===target){e.preventDefault();route();}
});
function go(hash,jump){pendingJump=jump||null;if(location.hash===hash)route();else location.hash=hash;}

/* ================= Apply ================= */
document.addEventListener('click',function(e){if(!e.target.closest('[data-apply]'))return;
  openModal('Apply to the programme','<p>Nhaka Scholars works through schools, so every student joins with a teacher\'s help.</p><ol class="small"><li><b>Talk to your teacher.</b> Tell them you would like to join Nhaka Scholars.</li><li><b>Your teacher contacts us</b> at the email below and arranges an introduction.</li><li><b>We meet you</b> through your school, by appointment.</li></ol><p class="small">Not at Chireya? Ask your school head to email us about bringing Nhaka to your school.</p><p class="small">Email: <b>'+esc(CONFIG.EMAIL)+'</b></p><p><a class="btn sm" href="mailto:'+esc(CONFIG.EMAIL)+'?subject='+encodeURIComponent('Nhaka Scholars - application')+'">EMAIL US</a></p>');
});

/* ================= Home ================= */
function renderReceipts(){
  $('receipts').innerHTML=FOUNDERS.map(function(f){
    return '<article class="card"><p class="eyebrow">Class of '+esc(f.cls)+'</p><p class="job">'+esc(f.job)+'</p><h3 style="margin-top:.2rem">'+esc(f.name)+'</h3><dl class="kv"><div><dt>Field: </dt><dd>'+esc(f.field)+'</dd></div><div><dt>Degrees: </dt><dd>'+esc(f.deg)+'</dd></div></dl></article>';}).join('');
}
function renderBanner(){
  var now=new Date(),items=[];
  OPPS.forEach(function(o){var st=(o.status||'').toLowerCase();if(st!=='verified'&&st!=='expected')return;
    var op=parseDate(o.opens),cl=parseDate(o.closes);
    if(op&&daysTo(op)>=0&&daysTo(op)<=45)items.push(o.name+' opens '+fmt(op));
    else if(cl&&daysTo(cl)>=0&&(!op||daysTo(op)<0))items.push(o.name+' closes '+fmt(cl));});
  var m=now.toLocaleDateString('en-GB',{month:'long'}).toUpperCase();
  $('banner').innerHTML='<b>THIS MONTH · '+esc(m)+'</b><br>'+esc(MONTH_NOTES[now.getMonth()])+(items.length?'<br><a href="#opportunities">Coming up: '+esc(items.slice(0,2).join(' · '))+' →</a>':'');
}

/* ================= Start here ================= */
function renderStart(){
  $('ladder').innerHTML=LADDER.map(function(l,i){
    return '<li data-n="'+(i+1)+'"><div class="card"><h3>'+esc(l.t)+'</h3><p class="xs dim" style="margin-top:.15rem">'+esc(l.age)+'</p><p class="small">'+esc(l.d)+'</p>'+(l.next?'<p class="xs dim">Leads to: '+esc(l.next)+'</p>':'')+(l.opp?'<p class="small"><a href="#opportunities" data-stagefilter="'+esc(l.opp)+'">Opportunities at this stage →</a></p>':'')+'</div></li>';}).join('');
  $('costs').innerHTML=COSTS.items.map(function(c){return '<li><b style="font-weight:600">'+esc(c[0])+'</b><br><span class="small dim">'+esc(c[1])+'</span></li>';}).join('');
  $('waivers').innerHTML=COSTS.waivers.map(function(c){return '<li><b style="font-weight:600">'+esc(c[0])+'</b><br><span class="small dim">'+esc(c[1])+'</span></li>';}).join('');
  $('girls').innerHTML=GIRLS.map(function(g){return '<article class="card"><h3>'+esc(g[0].toUpperCase())+'</h3><p class="small dim">'+esc(g[1])+'</p></article>';}).join('');
  $('wellbeing').innerHTML=WELLBEING.map(function(g){return '<article class="card"><h3>'+esc(g[0].toUpperCase())+'</h3><p class="small dim">'+esc(g[1])+'</p></article>';}).join('');
}
document.addEventListener('click',function(e){var a=e.target.closest('[data-stagefilter]');if(!a)return;$('opp-stage').value=a.getAttribute('data-stagefilter');renderOpps();});
function showStage(k){
  document.querySelectorAll('.stages button').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-stage')===k?'true':'false');});
  var s=STAGES[k];
  $('stage-out').innerHTML='<h3 style="margin-top:1.25rem">'+esc(s.t.toUpperCase())+'</h3><p class="small dim">'+esc(s.d)+'</p><ol class="moves">'+s.m.map(function(m){return '<li><b style="font-weight:600">'+esc(m[0])+'</b><br><span class="small dim">'+esc(m[1])+'</span></li>';}).join('')+'</ol>';
}
document.querySelectorAll('.stages button').forEach(function(b){b.addEventListener('click',function(){showStage(b.getAttribute('data-stage'));});});

/* ================= Opportunities ================= */
function badge(st){st=(st||'').toLowerCase();
  if(st==='verified')return '<span class="badge teal">VERIFIED</span>';
  if(st==='expected')return '<span class="badge gold">EXPECTED</span>';
  return '<span class="badge plain">CHECKING</span>';}
function whenText(o){
  var st=(o.status||'').toLowerCase(),op=parseDate(o.opens),cl=parseDate(o.closes),pre=st==='expected'?'Expected: ':'';
  if(st!=='verified'&&st!=='expected')return ['dim','Dates not confirmed yet - check the official site.'];
  if(cl){var d=daysTo(cl);
    if(d<0)return ['dim','Closed '+fmt(cl)+'. Watch for the next cycle.'];
    if(op&&daysTo(op)>0)return ['',pre+'opens '+fmt(op)+' · closes '+fmt(cl)];
    return [d<=30?'soon':'',pre+'closes '+fmt(cl)+' - '+(d===0?'today':d+' day'+(d===1?'':'s')+' left')];}
  if(op)return ['',pre+(daysTo(op)>0?'opens ':'opened ')+fmt(op)];
  return ['dim',st==='expected'?'Dates for this cycle not announced yet.':'See the official site for dates.'];
}
function oppKey(o){var c=parseDate(o.closes)||parseDate(o.opens),st=(o.status||'').toLowerCase();var r=st==='verified'?0:st==='expected'?1:2;var t=c?(daysTo(c)<0?9e5:daysTo(c)):5e5;return r*1e6+t;}
function fillSelect(id,vals,keep){var s=$(id);while(s.options.length>(keep||1))s.remove(keep||1);vals.sort().forEach(function(v){var o=document.createElement('option');o.textContent=v;s.appendChild(o);});}
function renderOpps(){
  var q=$('opp-q').value.toLowerCase(),sg=$('opp-stage').value,co=$('opp-country').value,ty=$('opp-type').value;
  var list=OPPS.map(function(o,i){o._i=i;return o;}).filter(function(o){
    var hay=[o.name,o.provider,o.country,o.fields,o.type,o.notes,o.tags].join(' ').toLowerCase();
    return (!q||hay.indexOf(q)>=0)&&(!sg||(o.stages||'').indexOf(sg)>=0)&&(!co||o.country===co)&&(!ty||o.type===ty);
  }).sort(function(a,b){return oppKey(a)-oppKey(b);});
  $('opp-grid').innerHTML=list.map(function(o){
    var link=safeUrl(o.link),w=whenText(o),stg=(o.stages||'').split(';').filter(Boolean),tags=(o.tags||'').split(';').filter(Boolean);
    var text=o.name+'\n'+w[1]+(o.funding?'\nFunding: '+o.funding:'')+(link?'\nOfficial site: '+link:'')+'\nShared from Nhaka Scholars - '+CONFIG.SITE_URL+'/#opportunities';
    return '<article class="card" id="opp-'+o._i+'"><div class="opp-head"><h3>'+esc(o.name)+'</h3>'+badge(o.status)+'</div>'+
      '<p class="meta">'+esc(o.type)+' · '+esc(o.country)+(o.provider?' · '+esc(o.provider):'')+'</p>'+
      '<div class="when '+w[0]+'">'+esc(w[1])+'</div>'+
      '<dl class="kv">'+(o.funding?'<div><dt>Funding: </dt><dd>'+esc(o.funding)+'</dd></div>':'')+(o.eligibility?'<div><dt>Who can apply: </dt><dd>'+esc(o.eligibility)+'</dd></div>':'')+(o.fields?'<div><dt>Fields: </dt><dd>'+esc(o.fields)+'</dd></div>':'')+'</dl>'+
      (o.notes?'<p class="small dim">'+esc(o.notes)+'</p>':'')+
      '<p style="margin-top:.5rem">'+stg.concat(tags).map(function(s){return '<span class="pill">'+esc(s.trim())+'</span>';}).join('')+'</p>'+
      '<div class="actions">'+(link?'<a class="btn sm" href="'+esc(link)+'" target="_blank" rel="noopener">OFFICIAL SITE ↗</a>':'')+shareButtons('opp'+o._i,text)+'</div></article>';
  }).join('');
  $('opp-count').textContent=list.length;$('opp-empty').hidden=list.length!==0;
}
function initOpps(){var cs={},ts={};OPPS.forEach(function(o){if(o.country)cs[o.country]=1;if(o.type)ts[o.type]=1;});fillSelect('opp-country',Object.keys(cs));fillSelect('opp-type',Object.keys(ts));renderOpps();renderBanner();}
['opp-q','opp-stage','opp-country','opp-type'].forEach(function(id){$(id).addEventListener('input',renderOpps);$(id).addEventListener('change',renderOpps);});

/* ================= Materials ================= */
function renderGuides(){
  $('guides').innerHTML=GUIDES.map(function(g,i){
    return '<details class="acc" id="guide-'+i+'"><summary><span><b style="font-weight:400">'+esc(g.t.toUpperCase())+'</b><small>'+esc(g.s)+'</small></span></summary><div class="body">'+g.h+'</div></details>';}).join('');
}
function renderGlossary(){var q=$('gl-q').value.toLowerCase();
  var list=GLOSSARY.filter(function(g){return !q||(g[0]+' '+g[1]).toLowerCase().indexOf(q)>=0;});
  $('glossary').innerHTML=list.length?list.map(function(g){return '<div id="gl-'+slug(g[0])+'"><dt>'+esc(g[0])+': </dt><dd>'+esc(g[1])+'</dd></div>';}).join(''):'<p class="small dim" style="margin:0">No word found.</p>';}
$('gl-q').addEventListener('input',renderGlossary);
var DOWNLOADS=[];
function dlCard(d){var l=safeUrl(d.link);
  return '<article class="card"><div class="opp-head"><h3>'+esc(d.title)+'</h3>'+(d.size?'<span class="badge plain">'+esc(d.size)+'</span>':'')+'</div>'+(d.description?'<p class="small dim">'+esc(d.description)+'</p>':'')+'<p>'+[d.type,d.stage,d.audience].filter(Boolean).map(function(s){return '<span class="pill">'+esc(s)+'</span>';}).join('')+'</p>'+(l?'<div class="actions"><a class="btn sm" href="'+esc(l)+'" target="_blank" rel="noopener">OPEN ↗</a></div>':'')+'</article>';}
var EMPTY_DL='<article class="card"><p class="small dim" style="margin:0">Downloads are coming soon - checklists, worksheets and session notes will appear here.</p></article>';
function renderDownloads(){
  var sg=$('dl-stage').value,ty=$('dl-type').value;
  var list=DOWNLOADS.filter(function(d){return (!sg||d.stage===sg)&&(!ty||d.type===ty);});
  $('downloads').innerHTML=list.length?list.map(dlCard).join(''):EMPTY_DL;
  var off=DOWNLOADS.filter(function(d){return /school/i.test(d.audience||'');});
  $('off-downloads').innerHTML=off.length?off.map(dlCard).join(''):EMPTY_DL;
}
function initDownloads(){var ss={},ts={};DOWNLOADS.forEach(function(d){if(d.stage)ss[d.stage]=1;if(d.type)ts[d.type]=1;});fillSelect('dl-stage',Object.keys(ss));fillSelect('dl-type',Object.keys(ts));renderDownloads();}
['dl-stage','dl-type'].forEach(function(id){$(id).addEventListener('change',renderDownloads);});

/* ================= Academy ================= */
function renderPassport(){
  var done={};try{done=JSON.parse(store('nhaka-passport')||'{}')||{};}catch(e){done={};}
  $('passport').innerHTML=PASSPORT.map(function(p,i){return '<li><label><input type="checkbox" data-pp="'+i+'"'+(done[i]?' checked':'')+'><span>'+esc(p)+'</span></label></li>';}).join('');
  function count(){var n=Object.keys(done).filter(function(k){return done[k];}).length;$('pp-count').textContent=n;$('pp-bar').style.width=(n/PASSPORT.length*100)+'%';}
  $('passport').addEventListener('change',function(e){var i=e.target.getAttribute('data-pp');if(i==null)return;done[i]=e.target.checked;store('nhaka-passport',JSON.stringify(done));count();});
  count();
  $('unis-src').textContent='Source: '+TOP_UNIS.source;
  $('unis-body').innerHTML=TOP_UNIS.list.map(function(u){return '<tr><td>'+esc(u[0])+'</td><td><a href="'+esc(u[3])+'" target="_blank" rel="noopener">'+esc(u[1])+'</a></td><td>'+esc(u[2])+'</td></tr>';}).join('');
}
function renderTrending(asof){
  $('trend-asof').textContent=asof?('As of '+asof+'. Updated each term.'):'Updated each term by the Nhaka team.';
  $('trending').innerHTML=TRENDING.map(function(t,i){var l=safeUrl(t.link);return '<article class="card"><p class="eyebrow">'+(i+1)+'</p><h3>'+esc(t.topic)+'</h3><p class="small dim">'+esc(t.why)+'</p>'+(l?'<p class="small"><a href="'+esc(l)+'" target="_blank" rel="noopener">Learn the basics ↗</a></p>':'')+'</article>';}).join('');
}
function fmtCap(v){if(!v)return '-';return v>=1e12?'$'+(v/1e12).toFixed(2)+' T':'$'+(v/1e9).toFixed(0)+' B';}
function renderCompanies(data){
  if(!data||!data.companies){$('companies').innerHTML='<tr><td colspan="6" class="dim">Company data will appear here once connected.</td></tr>';return;}
  $('co-asof').textContent='As of '+data.asOf+' · source: '+data.source+'.';
  $('companies').innerHTML=data.companies.map(function(c,i){var ch=c.change;var chs=(typeof ch==='number')?'<span class="'+(ch>=0?'up':'down')+'">'+(ch>=0?'▲ ':'▼ ')+Math.abs(ch*100).toFixed(1)+'%</span>':'<span class="dim">-</span>';
    return '<tr><td>'+(i+1)+'</td><td><b style="font-weight:600">'+esc(c.name)+'</b><br><span class="xs dim">'+esc(c.ticker)+' · '+esc(c.sector)+'<span class="show-sm"> · '+esc(c.country)+'<br>'+esc(c.what)+'</span></span></td><td class="small hs">'+esc(c.what)+'</td><td class="hs">'+esc(c.country)+'</td><td class="num">'+fmtCap(c.cap)+'</td><td class="num">'+chs+'</td></tr>';}).join('');
}
function renderAcademy(){
  renderPassport();renderTrending('');
  $('exchanges').innerHTML=EXCHANGES.map(function(x){return '<li><a href="'+esc(x[2])+'" target="_blank" rel="noopener">'+esc(x[0])+' ↗</a><br><span class="small dim">'+esc(x[1])+'</span></li>';}).join('');
  $('academy-sections').innerHTML='<p class="eyebrow">Learn</p><h2>Nine ways to learn</h2>'+ACADEMY.map(function(s){
    return '<details class="acc" id="ac-'+s.id+'"><summary><span><b style="font-weight:400">'+esc(s.t.toUpperCase())+'</b><small>'+esc(s.d)+'</small></span></summary><div class="body"><ul class="links">'+s.items.map(function(it){var l=safeUrl(it[2]);
      return '<li>'+(l?'<a href="'+esc(l)+'" target="_blank" rel="noopener">'+esc(it[0])+' ↗</a>':'<b style="font-weight:600">'+esc(it[0])+'</b>')+(it[3]?'<span class="tag">'+esc(it[3].toUpperCase())+'</span>':'')+'<br><span class="small dim">'+esc(it[1])+'</span></li>';}).join('')+'</ul></div></details>';}).join('');
  $('africans').innerHTML=AFRICANS.map(function(a){return '<article class="card"><h3>'+esc(a[0])+'</h3><p class="xs dim" style="margin-top:.1rem">'+esc(a[1])+'</p><p class="small">'+esc(a[2])+'</p></article>';}).join('');
  function getJSON(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json();});}
  (CONFIG.COMPANIES_URL?getJSON(CONFIG.COMPANIES_URL).catch(function(){return getJSON('data/companies.json');}):getJSON('data/companies.json'))
    .then(renderCompanies).catch(function(){renderCompanies(null);});
}

/* ================= Careers ================= */
function initCareers(){
  var subs={},fields={};CAREERS.forEach(function(c){c.s.concat(c.h).forEach(function(s){if(!/any subject/i.test(s))subs[s]=1;});fields[c.f]=1;});
  fillSelect('car-subj',Object.keys(subs));var fs=$('car-field');Object.keys(fields).forEach(function(f){var o=document.createElement('option');o.textContent=f;fs.appendChild(o);});
  $('stat-careers').textContent=CAREERS.length;renderCareers();
}
function renderCareers(){
  var q=$('car-q').value.toLowerCase(),sb=$('car-subj').value,fd=$('car-field').value;
  var list=CAREERS.map(function(c,i){c._i=i;return c;}).filter(function(c){
    var hay=[c.n,c.f,c.k,c.what,c.where,c.zim].join(' ').toLowerCase();
    var subjOk=!sb||c.s.indexOf(sb)>=0||c.h.indexOf(sb)>=0||(c.s.length===0);
    return (!q||hay.indexOf(q)>=0)&&subjOk&&(!fd||c.f===fd);});
  var groups={};list.forEach(function(c){(groups[c.f]=groups[c.f]||[]).push(c);});
  $('careers').innerHTML=Object.keys(groups).map(function(g){return '<h2 style="margin-top:1.5rem;font-size:18px">'+esc(g)+' <span class="dim small">('+groups[g].length+')</span></h2>'+groups[g].map(careerCard).join('');}).join('');
  $('car-count').textContent=list.length;$('car-empty').hidden=list.length!==0;
}
function careerCard(c){
  var subj=c.s.length?c.s.join(', '):'Any combination';
  var text=c.n+' - '+c.what+'\nA-Level subjects: '+subj+'\nHow it helps Zimbabwe: '+c.zim+'\nExplore 50+ careers: '+CONFIG.SITE_URL+'/#careers';
  return '<details class="acc career" id="car-'+c._i+'"><summary><span><b>'+esc(c.n.toUpperCase())+'</b><small>'+esc(c.what)+'</small></span></summary><div class="body">'+
   '<p>'+c.s.map(function(s){return '<span class="pill">'+esc(s)+'</span>';}).join('')+c.h.map(function(s){return '<span class="pill" style="opacity:.75">'+esc(s)+' (helps)</span>';}).join('')+'</p>'+
   '<h4>What they do</h4><p>'+esc(c.day)+'</p><h4>Where they work</h4><p>'+esc(c.where)+'</p>'+
   '<h4>A-Level subjects</h4><p>Usually: '+esc(subj)+(c.h.length?'. Helpful: '+esc(c.h.join(', ')):'')+'. Always check each university\'s exact requirements.</p>'+
   '<h4>How to qualify</h4><p>'+esc(c.study)+'</p><p class="small dim">'+esc(c.lic)+'</p>'+
   '<div class="zim"><h4 style="margin-top:0">How this helps Zimbabwe</h4><p>'+esc(c.zim)+'</p></div>'+
   '<h4>Myth vs reality</h4><p>'+esc(c.myth)+'</p>'+
   '<h4>Do this term</h4><p>'+esc(c.first)+'</p>'+
   (c.m?'<p class="small dim">Closest Nhaka founder: '+esc(c.m)+'</p>':'')+
   '<h4>Related careers</h4><p>'+c.rel.map(function(r){var j=CAREERS.findIndex(function(x){return x.n===r;});return j>=0?'<a href="#careers" data-jump="car-'+j+'" class="pill" style="text-decoration:none">'+esc(r)+'</a>':'<span class="pill">'+esc(r)+'</span>';}).join('')+'</p>'+
   '<div class="actions">'+shareButtons('car'+c._i,text)+'</div></div></details>';
}
['car-q','car-subj','car-field'].forEach(function(id){$(id).addEventListener('input',renderCareers);$(id).addEventListener('change',renderCareers);});

/* ================= Officials ================= */
function renderOfficials(){
  $('officials').innerHTML=OFFICIALS.map(function(s){
    var body=s.h?s.h:'<ul class="links">'+s.links.map(function(l){return '<li><a href="'+esc(l[2])+'" target="_blank" rel="noopener">'+esc(l[0])+' ↗</a><br><span class="small dim">'+esc(l[1])+'</span></li>';}).join('')+'</ul>';
    return '<details class="acc" id="off-'+s.id+'"'+(s.id==='safeguarding'?' open':'')+'><summary><span><b style="font-weight:400">'+esc(s.t.toUpperCase())+'</b></span></summary><div class="body">'+body+'</div></details>';}).join('');
  $('off-mail').textContent=CONFIG.EMAIL;$('foot-mail').textContent=CONFIG.EMAIL;
}

/* ================= Search ================= */
var INDEX=[];
function strip(h){return String(h).replace(/<[^>]+>/g,' ');}
function buildIndex(){
  INDEX=[];
  CAREERS.forEach(function(c,i){INDEX.push({t:c.n,d:c.what,cat:'Career',page:'#careers',jump:'car-'+i,hay:[c.n,c.f,c.k,c.what,c.zim,c.s.join(' ')].join(' ')});});
  OPPS.forEach(function(o,i){INDEX.push({t:o.name,d:o.type+' · '+o.country,cat:'Opportunity',page:'#opportunities',jump:'opp-'+i,hay:[o.name,o.country,o.type,o.fields,o.notes,o.tags].join(' ')});});
  GUIDES.forEach(function(g,i){INDEX.push({t:g.t,d:g.s,cat:'Guide',page:'#materials',jump:'guide-'+i,hay:g.t+' '+g.s+' '+strip(g.h)});});
  GLOSSARY.forEach(function(g){INDEX.push({t:g[0],d:g[1],cat:'Glossary',page:'#materials',jump:'gl-'+slug(g[0]),hay:g[0]+' '+g[1]});});
  ACADEMY.forEach(function(s){s.items.forEach(function(it){INDEX.push({t:it[0],d:it[1],cat:'Nhaka Academy · '+s.t,page:'#academy',jump:'ac-'+s.id,hay:it[0]+' '+it[1]+' '+s.t});});});
  LADDER.forEach(function(l){INDEX.push({t:l.t,d:l.d,cat:'The whole ladder',page:'#start',jump:'ladder-sec',hay:l.t+' '+l.d});});
  OFFICIALS.forEach(function(s){INDEX.push({t:s.t,d:'For school officials',cat:'For school officials',page:'#officials',jump:'off-'+s.id,hay:s.t+' '+strip(s.h||'')+' '+(s.links||[]).map(function(l){return l.join(' ');}).join(' ')});});
  [['What it really costs','costs-sec','fees passport visa waiver money cost'],['Support for girls','girls-sec','girls marriage pads camfed'],['Rejection is normal','wellbeing-sec','rejection stress mental health childline help'],['World\'s top 15 universities','unis','ranking university mit harvard oxford'],['World\'s biggest companies','companies-sec','companies stock market shares apple'],['Global Citizen Passport','passport-sec','passport checklist']].forEach(function(x){INDEX.push({t:x[0],d:'',cat:'Section',page:x[1]==='costs-sec'||x[1]==='girls-sec'||x[1]==='wellbeing-sec'?'#start':'#academy',jump:x[1],hay:x[0]+' '+x[2]});});
}
function runSearch(q){
  var words=q.toLowerCase().split(/\s+/).filter(Boolean);
  var res=INDEX.map(function(r){var h=r.hay.toLowerCase(),s=0;for(var i=0;i<words.length;i++){if(h.indexOf(words[i])<0)return null;s+=(r.t.toLowerCase().indexOf(words[i])>=0?3:1);}return {r:r,s:s};}).filter(Boolean).sort(function(a,b){return b.s-a.s;}).slice(0,40);
  $('search-sum').textContent=res.length+' result'+(res.length===1?'':'s')+' for "'+q+'"';
  $('search-results').innerHTML=res.length?res.map(function(x,i){return '<a class="card result" href="'+x.r.page+'" data-jump="'+esc(x.r.jump)+'"><p class="eyebrow">'+esc(x.r.cat)+'</p><h3>'+esc(x.r.t)+'</h3>'+(x.r.d?'<p class="small dim">'+esc(x.r.d)+'</p>':'')+'</a>';}).join(''):'<p class="dim">Nothing found. Try a simpler word, like "medicine", "India" or "passport".</p>';
}
$('site-search').addEventListener('submit',function(e){e.preventDefault();var q=$('q').value.trim();if(!q)return;runSearch(q);go('#search');});

/* ================= Paper Pack ================= */
var paperDone=false;
function renderPaper(){
  if(paperDone)return;paperDone=true;
  var h='<div class="pp-sec"><h2>NHAKA SCHOLARS - PAPER PACK</h2><p>Free mentorship for students in rural Zimbabwean secondary schools. Contact through your teacher, or email '+esc(CONFIG.EMAIL)+'. Website: '+esc(CONFIG.SITE_URL)+'</p><p><b>Nhaka never charges students or families. If anyone asks for money in Nhaka\'s name, it is not us.</b></p></div>';
  h+='<div class="pp-sec"><h2>THE WHOLE LADDER</h2><ol>'+LADDER.map(function(l){return '<li><b>'+esc(l.t)+'</b> ('+esc(l.age)+') - '+esc(l.d)+'</li>';}).join('')+'</ol></div>';
  h+='<div class="pp-sec"><h2>YOUR FIRST MOVES</h2>'+['f3','l6','u6'].map(function(k){var s=STAGES[k];return '<h3>'+esc(s.t.toUpperCase())+'</h3><ol>'+s.m.map(function(m){return '<li><b>'+esc(m[0])+':</b> '+esc(m[1])+'</li>';}).join('')+'</ol>';}).join('')+'</div>';
  h+='<div class="pp-sec"><h2>GUIDES</h2>'+GUIDES.map(function(g){return '<h3>'+esc(g.t.toUpperCase())+'</h3>'+g.h;}).join('')+'</div>';
  h+='<div class="pp-sec"><h2>OPPORTUNITIES</h2><p>Always check the official website. Status: Verified = checked; Expected = based on last cycle; Checking = still verifying.</p><ul>'+OPPS.map(function(o){return '<li><b>'+esc(o.name)+'</b> ['+esc(o.status||'Checking')+'] - '+esc(o.country)+'. '+esc(whenText(o)[1])+(safeUrl(o.link)?' '+esc(o.link):'')+'</li>';}).join('')+'</ul></div>';
  h+='<div class="pp-sec"><h2>WHAT IT REALLY COSTS</h2><ul>'+COSTS.items.concat(COSTS.waivers).map(function(c){return '<li><b>'+esc(c[0])+':</b> '+esc(c[1])+'</li>';}).join('')+'</ul></div>';
  h+='<div class="pp-sec"><h2>CAREER PATHWAYS - '+CAREERS.length+' CAREERS</h2><ul>'+CAREERS.map(function(c){return '<li><b>'+esc(c.n)+'</b> ('+esc(c.s.length?c.s.join(', '):'any subjects')+'): '+esc(c.what)+' <i>Helps Zimbabwe:</i> '+esc(c.zim)+'</li>';}).join('')+'</ul></div>';
  h+='<div class="pp-sec"><h2>GLOSSARY</h2><ul>'+GLOSSARY.map(function(g){return '<li><b>'+esc(g[0])+':</b> '+esc(g[1])+'</li>';}).join('')+'</ul></div>';
  h+='<div class="pp-sec"><h2>NEED HELP NOW?</h2><p>Childline Zimbabwe: call 116 - free from any network, 24 hours, in English, Shona or Ndebele.</p></div>';
  $('paper').innerHTML=h;
}
$('print-btn').addEventListener('click',function(){try{window.print();}catch(e){toast('Use your browser menu to print');}});

/* ================= Sheets ================= */
function loadCSV(url,cb){if(!url)return;fetch(url).then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(t){cb(parseCSV(t));}).catch(function(){});}
function loadSheets(){
  loadCSV(CONFIG.OPPORTUNITIES_CSV,function(rows){rows=rows.filter(function(o){return o.name&&(o.show||'yes').toLowerCase()!=='no';});if(rows.length){OPPS=rows;$('opp-source').textContent='Live list, updated by the founders';initOpps();buildIndex();}});
  loadCSV(CONFIG.MATERIALS_CSV,function(rows){DOWNLOADS=rows.filter(function(d){return d.title&&(d.show||'yes').toLowerCase()!=='no';});initDownloads();});
  loadCSV(CONFIG.TRENDING_CSV,function(rows){rows=rows.filter(function(t){return t.topic;});if(rows.length){TRENDING=rows.slice(0,10);renderTrending(rows[0].asof||'');}});
}

/* ================= Offline + install ================= */
var deferredPrompt=null;
function offlineState(){var el=$('offline-state');
  if(!('serviceWorker' in navigator)){el.textContent='';return;}
  navigator.serviceWorker.getRegistration().then(function(r){el.textContent=r&&r.active?'✓ Saved for offline use':'';}).catch(function(){});}
try{
  if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){
    navigator.serviceWorker.register('sw.js').then(function(){setTimeout(offlineState,1500);}).catch(function(){});
  }
}catch(e){}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferredPrompt=e;$('install-btn').hidden=false;});
$('install-btn').addEventListener('click',function(){if(!deferredPrompt)return;deferredPrompt.prompt();deferredPrompt=null;$('install-btn').hidden=true;});

/* ================= Analytics (optional, privacy-friendly) ================= */
if(CONFIG.GOATCOUNTER_CODE&&/^[a-z0-9-]+$/.test(CONFIG.GOATCOUNTER_CODE)){
  var gc=document.createElement('script');gc.async=true;gc.src='https://gc.zgo.at/count.js';gc.setAttribute('data-goatcounter','https://'+CONFIG.GOATCOUNTER_CODE+'.goatcounter.com/count');document.head.appendChild(gc);
}

/* ================= Start ================= */
$('yr').textContent=new Date().getFullYear();
renderReceipts();renderStart();showStage('f3');initOpps();renderGuides();renderGlossary();initDownloads();renderAcademy();initCareers();renderOfficials();buildIndex();route();loadSheets();
}
