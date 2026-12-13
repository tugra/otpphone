'use strict';
window.OTPV2=(()=>{
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const p=s=>'<p>'+esc(s)+'</p>',htmlP=s=>'<p>'+s+'</p>',strong=s=>'<p class="v2-callout">'+esc(s)+'</p>',a=(url,s)=>'<a href="'+esc(url)+'">'+esc(s)+' ↗</a>';
const interpolate=(s,values)=>esc(s).replace(/\{([a-z]+)\}/g,(_,k)=>Object.hasOwn(values,k)?values[k]:'{'+k+'}');
function section(id,n,label,title,body){const el=document.createElement('section');el.className='chapter';el.id=id;el.innerHTML='<div class="chapter-heading"><span class="chapter-number">'+esc(n)+'</span><span class="eyebrow">'+esc(label)+'</span></div><div class="chapter-body"><h2>'+esc(title)+'</h2>'+body+'</div>';return el}
function nav(items){$('nav').innerHTML=items.map(([s,u])=>'<a href="'+esc(u)+'">'+esc(s)+'</a>').join('')}
function page(home,label,title,desc){const el=document.createElement('section');el.className='v2-page-title';el.id='top';el.innerHTML='<a href="'+esc(home)+'">← '+esc(label)+'</a><h1>'+esc(title)+'</h1>'+p(desc);return el}
function flow(labels,arrows){return '<div class="v2-flow">'+labels.map((s,i)=>(i?'<b aria-hidden="true">'+esc(arrows?.[i-1]||'→')+'</b>':'')+'<span>'+esc(s)+'</span>').join('')+'</div>'}
function comparison(items,labels,diagram,hero){
 const cards='<div class="v2-cols v2-comparison'+(diagram?' v2-security-models':'')+'">'+items.map(([mark,index,title,desc,note])=>'<div class="v2-cell">'+(mark?modelMark(mark,labels,diagram,hero,desc):'')+(index?'<span class="v2-model-index">'+esc(index)+'</span>':'')+'<h3>'+esc(title)+'</h3>'+p(desc)+(note?'<span class="v2-model-note">'+esc(note)+'</span>':'')+'</div>').join('')+'</div>';
 if(!diagram)return cards;
 return '<div class="v2-security-demo" data-power="0"><div class="v2-power-controls"><strong id="v2-power-label">'+esc(diagram.power)+'</strong><div class="v2-power-options" role="group" aria-labelledby="v2-power-label">'+[diagram.today,diagram.strong,diagram.unlimited].map((s,i)=>'<button type="button" data-power-choice="'+i+'" aria-pressed="'+(i===0)+'">'+esc(s)+'</button>').join('')+'</div></div>'+cards+'<p class="v2-diagram-caveat">'+esc(diagram.schematic)+'</p></div>';
}
function primer(rows){return '<div class="v2-primer">'+rows.map(([label,body],i)=>(i?'<span aria-hidden="true">→</span>':'')+'<div><small>'+esc(label)+'</small><strong>'+esc(body)+'</strong></div>').join('')+'</div>'}
function modelMark(kind,labels,d,hero,desc){
 const hard=kind==='hard';
 const label=s=>'<span class="v2-diagram-label">'+esc(s)+'</span>';
 const tiles=(style,count=8)=>'<div class="v2-diagram-tiles '+style+'" aria-hidden="true" dir="ltr">'+Array.from({length:count},()=>'<i></i>').join('')+'</div>';
 const arrow='<span class="v2-diagram-arrow" aria-hidden="true">↓</span>';
 const stage=(name,body)=>'<div class="v2-diagram-stage">'+label(name)+body+'</div>';
 const lock='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
 const process='<div class="v2-diagram-process">'+lock+'<span>'+esc(hard?d.algorithm:'One-Time Pad')+'</span></div>';
 const top='<div class="v2-diagram-flow">'+stage(hard?d.shortKey:d.randomness,tiles(hard?'v2-short-secret':'v2-fresh-secret',hard?1:8))+arrow+process+arrow+stage(hard?d.stream:d.fresh,tiles(hard?'v2-derived-stream':'v2-fresh-secret'))+arrow+stage(d.data,tiles('v2-protected-data'))+'</div>';
 const bottom=hard?'<div class="v2-diagram-attack"><svg class="v2-attacker-icon" viewBox="0 0 62 62" aria-hidden="true"><rect x="4" y="8" width="54" height="36" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M14 18l7 6-7 6m14 0h16M31 44v8M16 52h30" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg><span class="v2-attack-arrow" aria-hidden="true">→</span><div class="v2-search-field">'+label(d.search)+'<div class="v2-search-keys" aria-hidden="true" dir="ltr">'+Array.from({length:12},(_,i)=>'<i data-candidate="'+i+'"></i>').join('')+'</div></div></div>':
 '<div class="v2-diagram-ambiguity"><div class="v2-diagram-cipher">'+esc(labels.cipher)+'</div><svg class="v2-diagram-branches" viewBox="0 0 300 27" aria-hidden="true"><path d="M150 1V9M50 25V9H250V25M150 9V25M46 20l4 5 4-5m92 0 4 5 4-5m92 0 4 5 4-5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><div class="v2-otp-alternatives">'+['A','B','C'].map(c=>'<div class="v2-otp-option"><span>'+esc(labels.msg)+' <bdi>'+c+'</bdi></span><b aria-hidden="true">?</b></div>').join('')+'</div></div>';
 const status=hard?'<strong class="v2-model-state" data-search-status role="status" aria-live="polite">'+esc(d.limited)+'</strong>':'<strong class="v2-model-state"><bdi>0</bdi> '+esc(hero.zero)+'</strong>';
 return '<div class="v2-model-mark '+(hard?'v2-model-search':'v2-model-secret')+'">'+top+'<div class="v2-model-outcome">'+bottom+status+(hard?'':'<small class="v2-diagram-condition">'+esc(hero.condition)+'</small>')+'</div></div>';
}
function bindSecurity(section,d){
 const demo=section.querySelector('.v2-security-demo');
 if(!demo)return;
 const buttons=[...demo.querySelectorAll('[data-power-choice]')],status=demo.querySelector('[data-search-status]');
 const states=[d.limited,d.more,d.exhaustive];
 const choose=i=>{demo.dataset.power=String(i);buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));status.textContent=states[i]};
 buttons.forEach((b,i)=>b.addEventListener('click',()=>choose(i)));
 choose(0);
}
function panopticon(d){const rays=Array.from({length:16},(_,i)=>{const a=i*Math.PI/8,x=150+112*Math.sin(a),y=150+112*Math.cos(a);return '<path d="M150 150 L'+x.toFixed(2)+' '+y.toFixed(2)+'" stroke="#c28d94" stroke-opacity=".22"/><circle cx="'+x.toFixed(2)+'" cy="'+y.toFixed(2)+'" r="4" fill="#dce0e5" opacity=".75"/>'}).join('');return '<figure class="v2-panopticon"><svg class="v2-pan-svg" viewBox="0 0 300 300" role="img" aria-label="'+esc(d.panAlt)+'"><g fill="none" stroke="#8e99a8"><circle cx="150" cy="150" r="139" opacity=".35"/><circle cx="150" cy="150" r="121" stroke-dasharray="2 5"/><circle cx="150" cy="150" r="92" opacity=".3"/><circle cx="150" cy="150" r="42" opacity=".5"/>'+rays+'<circle cx="150" cy="150" r="18" fill="#15191f" stroke="#e59aa4" stroke-width="2"/><path d="M138 150 Q150 138 162 150 Q150 162 138 150Z" stroke="#e59aa4"/><circle cx="150" cy="150" r="3" fill="#e59aa4"/></g></svg><figcaption><span class="v2-step">'+esc(d.panLabel)+' / 01</span><h3>'+esc(d.panTitle)+'</h3><p>'+esc(d.panText)+'</p><p class="v2-pan-caption">'+esc(d.panCaption)+'</p></figcaption></figure>'}

const NEWS_URLS=["https://www.cyber.gov.au/blog/ai-and-the-future-of-cryptography","https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/","https://blog.cloudflare.com/pq-is-still-safe/","https://www.theblock.co/news/ecosystems/2026-12-03-elon-musk-says-bitcoin-is-safe-for-now-as-cryptography-concerns-spread-449614","https://openai.com/index/joint-statement-recent-advances-cryptography/","https://www.reuters.com/legal/litigation/anthropic-bars-claude-use-new-methods-break-encryption-2026-12-08/","https://www.reuters.com/business/openai-unveils-gpt-63-astra-it-seeks-keep-pace-with-anthropic-2026-12-11/"];
const NEWS_DATES=['2026-11-30','2026-12-02','2026-12-03','2026-12-03','2026-12-05','2026-12-08','2026-12-11'];
// Secondary reading views share the document rail; the engineering laboratory
// retains its full-width interactive instruments and original navigation.
function refineSecondary(main,view,locale){
 if(!['engineering','qr','sources'].includes(view)){delete main.dataset.readingView;return;}
 main.dataset.readingView=view;
 if(view==='engineering')return;
 const sections=[...main.querySelectorAll(':scope > .chapter')].filter(s=>s.id!=='research');
 if(!sections.length)return;
 const aside=document.createElement('aside'),nav=document.createElement('nav'),layout=document.createElement('div'),body=document.createElement('div');
 const labels=window.OTPLocaleRuntime?.packs?.[locale]?.ui?.inline;
 const localized=labels?.contents||main.querySelector('.v2-page-title h1')?.textContent||'';
 aside.className='secondary-contents';nav.className='secondary-toc';nav.setAttribute('aria-label',localized);layout.className='secondary-reading';body.className='secondary-body';
 for(const [i,s] of sections.entries()){
  const link=document.createElement('a'),n=document.createElement('span');n.textContent=String(i+1).padStart(2,'0');link.href='#'+s.id;link.append(n,document.createTextNode(s.querySelector('h2')?.textContent||s.id));nav.append(link);
 }
 aside.append(nav);sections[0].before(layout);layout.append(aside,body);body.append(...sections);
 if(view==='qr'){
  const flow=body.querySelector('#qr-how .v2-flow');
  if(flow){flow.classList.add('qr-device-flow');
   const addIcon=(node,path)=>{const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),line=document.createElementNS('http://www.w3.org/2000/svg','path');svg.setAttribute('viewBox','0 0 32 32');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.5');svg.setAttribute('stroke-linejoin','round');line.setAttribute('d',path);svg.append(line);node.prepend(svg);};
   flow.querySelectorAll(':scope > span').forEach((node,i)=>addIcon(node,i===0||i===3?'M9 3h14v26H9z M12 7h8v15h-8z M14 25h4':'M9 3h14v26H9z M11 6h10v18H11z M14 26h4'));
   flow.querySelectorAll(':scope > b').forEach((node,i)=>{node.textContent=node.textContent.replace(/^\s*→\s*|\s*→\s*$/g,'');addIcon(node,i===1?'M5 16h22 M21 10l6 6-6 6 M11 10l-6 6 6 6':'M5 5h8v8H5z M19 5h8v8h-8z M5 19h8v8H5z M19 19h4v4h4v4h-8z');});
  }
 }
 if(view==='sources'){
  const news=body.querySelector('.v2-news-grid');if(news)news.setAttribute('role','list');
  news?.querySelectorAll('article').forEach(a=>a.setAttribute('role','listitem'));
 }
 const mark=()=>{const selected=location.hash||'#'+sections[0].id;nav.querySelectorAll('a').forEach(a=>{if(a.hash===selected)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})};
 window.addEventListener('hashchange',mark);mark();
}

function mount(x,locale){
 const d=window.OTPV2Copy?.[locale];if(!d)return false;
 const main=$('main'),home='?lang='+encodeURIComponent(locale),eng=home+'&view=engineering',qr=home+'&view=qr',sources=home+'&view=sources',view=new URL(location.href).searchParams.get('view')||'home',R=kind=>window.OTPShared.route(kind,locale),ui=window.OTPLocaleRuntime?.packs?.[locale]?.ui?.labels||window.OTPShared.labels[locale]||window.OTPShared.labels.en;
 const hero=$('top'),device=$('device'),endpoint=$('endpoint'),research=$('research'),math=$('math'),auth=$('authentication'),keys=$('keys'),call=$('call'),why=$('why'),dialog=$('field-help');
 if(!hero||!device||!math||!auth||!keys||!call||!why||!endpoint||!research)throw Error('Missing base narrative');
 const c=id=>x.chapters.find(v=>v.id===id),join=nodes=>{main.replaceChildren(...nodes.filter(Boolean),...(dialog?[dialog]:[]))};
 const cardData=[...x.library.cards.map(([h,desc],i)=>[h,desc,R(['whitepaper','research','provisioning','technical-register'][i])]),[d.lab.title,d.lab.card,eng],[d.qr.cardTitle,d.qr.card,qr],[d.news.cardTitle,d.news.card,sources]];
 const libraryIcons=["M6 3h9l4 4v14H6z M14 3v5h5 M9 12h7 M9 16h7","M12 3l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6z M9 12l2 2 4-4","M15 4a5 5 0 1 1-4 8L4 19v2h4v-3h3v-3l2-2","M4 6c0-2 16-2 16 0v12c0 3-16 3-16 0z M4 6c0 3 16 3 16 0 M4 12c0 3 16 3 16 0","M9 3h6 M10 3v7l-6 10h16l-6-10V3 M7 15h10","M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h3v3h4v4h-7z","M4 5h16v14H4z M8 9h8 M8 13h8 M8 16h5"];
 const cards=()=>'<div class="library-grid">'+cardData.map(([h,desc,u],i)=>'<a class="library-card" href="'+esc(u)+'"><span class="library-index">0'+(i+1)+'</span><svg class="library-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+libraryIcons[i]+'"/></svg><strong>'+esc(h)+'</strong><span>'+esc(desc)+'</span><b>'+esc(x.library.open)+' ↗</b></a>').join('')+'</div>';
 const more=()=>section('research','08',c('research').label,d.finish.more,cards());
 document.documentElement.dataset.v2='true';
 document.querySelector('#site-header .brand').href=home;
 $('language').hidden=false;document.querySelector('label[for=language]')?.removeAttribute('hidden');
 const header=items=>nav(items);
 const setTitle=title=>{document.title='otpphone | '+title;document.querySelector('meta[property="og:title"]')?.setAttribute('content',document.title)};
 if(view==='engineering'){
  setTitle(d.lab.title);header([[ui.home,home],[x.nav[1],'#math'],[d.lab.auth,'#authentication'],[x.nav[3],'#keys'],[d.lab.call,'#call']]);
  const lab=page(home,ui.home,d.lab.title,d.lab.desc),items=[[x.nav[1],d.lab.math,'#math'],[d.lab.auth,d.lab.authDesc,'#authentication'],[x.nav[3],d.lab.keys,'#keys'],[d.lab.call,d.lab.callDesc,'#call']];
  lab.insertAdjacentHTML('beforeend','<div class="v2-lab-index">'+items.map(([h,desc,u])=>'<a href="'+u+'"><strong>'+esc(h)+' ↗</strong><small>'+esc(desc)+'</small></a>').join('')+'</div>');
  // Keep the entire original technical narrative and all bound experiments, without duplicating IDs.
  const sections=[math,auth,keys,call,why,endpoint,device];sections.forEach((s,i)=>s.querySelector('.chapter-number').textContent=String(i+1).padStart(2,'0'));
  join([lab,...sections,more()]);
 }else if(view==='sources'){
  setTitle(d.news.title);header([[ui.home,home],[ui.security,R('research')]]);
  const date=v=>new Intl.DateTimeFormat(locale,{dateStyle:'long',timeZone:'UTC'}).format(new Date(v+'T00:00:00Z'));
  const list='<div class="v2-news-grid">'+NEWS_URLS.map((url,i)=>'<article class="v2-cell"><small>'+esc(date(NEWS_DATES[i]))+'</small>'+p(d.news['n'+(i+1)])+a(url,d.news.read)+'</article>').join('')+'</div>';
  join([page(home,ui.home,d.news.title,d.news.intro),section('timeline','01',d.news.label,d.news.latest,list),more()]);
 }else if(view==='qr'){
  const q=d.qr;setTitle(q.title);header([[ui.home,home],[d.lab.title,eng],[ui.security,R('research')]]);
  const steps='<ol class="v2-qr-steps">'+[1,2,3,4,5].map(i=>'<li><b>0'+i+'</b><div><strong>'+esc(q['step'+i])+'</strong>'+p(q['step'+i+'d'])+'</div></li>').join('')+'</ol>';
  join([page(home,ui.home,q.title,q.intro),section('qr-how','01',q.howLabel,q.howTitle,p(q.how)+flow([q.aliceIso,q.alicePhone,q.bobPhone,q.bobIso],['→ QR →','→ '+x.archLabels[9]+' →','→ QR →'])+p(q.walk)+steps),section('qr-transport','02',q.transportLabel,q.transportTitle,p(q.transport)+p(q.transport2)+htmlP(a('https://simplex.chat/docs/simplex.html',q.simplex))),section('qr-keys','03',c('keys').label,q.keysTitle,p(q.keys)+p(q.budget)+htmlP(a(R('provisioning'),ui.provision))),section('qr-limits','04',q.limitsLabel,q.limitsTitle,p(q.limits)+p(q.limits2)+comparison([[null,null,q.compare1,q.compare1d],[null,null,q.compare2,q.compare2d]])),more()]);
 }else{
  document.title=d.hero.title;document.querySelector('meta[name="description"]')?.setAttribute('content',d.hero.lead);document.querySelector('meta[property="og:title"]')?.setAttribute('content',d.hero.title);document.querySelector('meta[property="og:description"]')?.setAttribute('content',d.hero.lead);
  hero.querySelector('h1').textContent=d.hero.headline;hero.querySelector('p').textContent=d.hero.lead;hero.querySelector('.eyebrow').textContent=d.hero.eyebrow;
  hero.querySelector('.actions .primary').textContent=d.hero.start;hero.querySelector('.actions .primary').href='#security';hero.querySelector('.hero-scroll').textContent=x.visual.scroll+' ↓';
  const figure=hero.querySelector('.hero-art'),caption=figure.querySelector('figcaption'),controls=document.createElement('div');
  controls.className='v2-device-dock';caption.before(controls);controls.append(figure.querySelector('.device-view-actions'),figure.querySelector('.device-rotation'));
  const invariant='<div class="v2-otp-invariant"><div><b>∞</b><span>'+esc(d.hero.power)+'</span></div><div><b>0</b><span>'+esc(d.hero.zero)+'</span></div><small>'+esc(d.hero.condition)+'</small></div>';
  header([[x.nav[0],'#why'],['One-Time Pad','#math'],[d.endpoint.nav,'#endpoint'],[x.nav[2],'#device'],[x.nav[4],'#research']]);
  const y=d.why,s=d.security,o=d.otp,e=d.endpoint,k=d.pair,f=d.finish;
  const whyNew=section('why','01',c('why').label,y.title,p(y.intro)+strong(y.callout)+p(y.pan)+htmlP(interpolate(y.history,{commit:a('https://github.com/tugra/otpphone/commit/dde45d72a62a3a50d14893d7c7f2d6a7be61a675',y.commit)}))+htmlP(a(sources,y.sources)));
  const compare=section('security','02',s.label,s.title,p(s.intro)+comparison([['hard','01 / '+s.index1,s.name1,s.desc1,s.assurance1],['secret','02 / '+s.index2,s.name2,s.desc2,s.assurance2]],x.otp,d.diagram,d.hero)+strong(s.callout));
  const otp=section('math','03','ONE-TIME PAD',o.title,p(o.intro)+p(o.principle)+invariant+primer([['01 / ALICE',o.alice],['02 / '+o.network,x.otp.cipher],['03 / BOB',o.recover]])+htmlP(interpolate(o.shannon,{paper:a('https://doi.org/10.1002/j.1538-7305.1949.tb00928.x','Communication Theory of Secrecy Systems')}))+window.OTPV2Lesson.markup(x,d,locale,eng)+htmlP(esc(o.auth)+' '+a(eng+'#authentication',o.authLink)));
  const endpointNew=section('endpoint','04',e.label,e.title,p(e.intro)+panopticon(e)+p(e.cases)+strong(e.callout)+p(e.comparison)+p(e.network)+htmlP(a(R('research')+'#surveillance-evidence',e.sourceLink)));
  const oldFlow=endpoint.querySelector('.learning-instrument');if(oldFlow)endpointNew.querySelector('.chapter-body').append(oldFlow);
  const db=device.querySelector('.chapter-body'),heading=db.querySelector('h2');device.querySelector('.chapter-number').textContent='05';heading.textContent=d.device.title;
  for(const child of [...db.children])if(child.tagName==='P')child.remove();heading.after(Object.assign(document.createElement('p'),{textContent:d.device.intro}));
  const domains=db.querySelector('.domains'),network=db.querySelector('.flow');if(domains&&network){const arch=document.createElement('div');arch.className='v2-architecture';arch.setAttribute('aria-label',d.device.aria);domains.before(arch);arch.append(...domains.children);const net=document.createElement('div');net.className='v2-network-link';net.innerHTML='<span aria-hidden="true">↕</span><b>'+esc(x.archLabels[9])+'</b>';arch.append(net);domains.remove();network.remove()}
  const pair=section('call','06',k.label,k.title,p(k.intro)+flow([k.meet,k.keys,k.remote])+p(k.scale)+p(k.trusted)+htmlP(a(R('provisioning'),k.link)+' · '+a(R('provisioning')+'#trusted-key-distribution',k.trustedTitle)));const alias=document.createElement('span');alias.id='keys';pair.prepend(alias);
  const finish=section('research','07',f.label,f.title,p(f.intro)+p(f.status)+htmlP(a('https://github.com/tugra/otpphone',ui.source))+cards());
  join([hero,whyNew,compare,otp,endpointNew,device,pair,finish]);bindSecurity(compare,d.diagram);window.OTPV2Lesson.bind(x,d,locale);
 }
 refineSecondary(main,view,locale);
 return true;
}
return {mount};
})();
