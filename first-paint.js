'use strict';
// A small parser-blocking bootstrap, packaged with released first-screen strings.
(()=>{
 const catalog=/*OTP_FIRST_PAINT_CATALOG*/{};
 const root=document.documentElement;
 if(document.currentScript?.dataset.phase==='shell'&&window.OTPFirstPaint){
  window.OTPFirstPaint.mountShell();return;
 }
 const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
 const choose=codes=>{
  const normalize=v=>{
   let code=String(v||'').toLowerCase().split(/[-_]/)[0];
   if(['nb','nn'].includes(code))code='no';
   if(code==='iw')code='he';if(code==='in')code='id';
   return codes.includes(code)?code:null;
  };
  return [normalize(new URL(location.href).searchParams.get('lang')),
   normalize(get('otp-next-lang')),normalize(get('otpphone-language')),
   ...(navigator.languages||[]).map(normalize),normalize(navigator.language),
   normalize(get('tugrateng-language')),'en'].find(Boolean);
 };
 const requested=Object.keys(catalog).length?choose(Object.keys(catalog)):null;
 const x=requested&&catalog[requested],oldTitle=document.title;
 const direction=code=>['ar','he','fa'].includes(code)?'rtl':'ltr';
 const saved=get('otpphone-theme')||get('otp-next-theme');
 const mode=['light','dark'].includes(saved)?saved:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
 const finish=()=>{delete root.dataset.otpBoot};
 root.dataset.otpBoot='pending';
 root.dataset.theme=mode;root.style.colorScheme=mode==='light'?'only light':'dark';
 if(x){root.lang=requested;root.dir=direction(requested);document.title=x.title;if(x.v2)root.dataset.v2='true'}
 const mountShell=()=>{
  if(!x||root.dataset.otpBoot!=='pending')return;
  const $=id=>document.getElementById(id),hero=document.querySelector('main .hero'),h=hero?.querySelector('h1'),p=hero?.querySelectorAll('p');
  if(!h||p.length!==2||!$('language')||!$('chapter-menu')||!$('theme')||!$('skip'))return;
  root.lang=requested;root.dir=direction(requested);document.title=x.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content',x.lead);
  $('skip').textContent=x.skip;
  document.querySelector('label[for="language"]').textContent=x.language;
  $('chapter-menu').textContent=x.chapterMenu;$('chapter-menu').disabled=true;
  $('theme').setAttribute('aria-label',x.theme);$('theme').disabled=true;
  $('theme').textContent=mode==='dark'?'☾':'☀';
  $('theme').setAttribute('aria-pressed',String(mode==='dark'));
  $('nav').setAttribute('aria-label',x.navigation);
  const select=$('language');
  select.replaceChildren(...Object.entries(catalog).map(([code,item])=>{
   const option=document.createElement('option');option.value=code;option.textContent=item.label;option.selected=code===requested;return option;
  }));
  select.onchange=()=>{
   const code=select.value;set('otp-next-lang',code);set('otpphone-language',code);
   const url=new URL(location.href);url.searchParams.set('lang',code);location.assign(url.href);
  };
  h.textContent=x.hero;p[0].textContent=x.lead+' '+x.concept;
  p[1].replaceChildren(...x.links.flatMap(([label,href],i)=>{
   const a=document.createElement('a');a.href=href;a.textContent=label;
   return i?[document.createTextNode(' · '),a]:[a];
  }));
  root.dataset.otpBoot='shell';
 };
 const prepare=()=>{
  const select=document.getElementById('language'),menu=document.getElementById('chapter-menu'),theme=document.getElementById('theme');
  if(select)select.onchange=null;if(menu)menu.disabled=false;if(theme)theme.disabled=false;
 };
 window.OTPFirstPaint=Object.freeze({requested,choose,mountShell,prepare,finish});
 // A translated shell survives failed deferred assets; no-JS fallback stays visible.
 document.addEventListener('DOMContentLoaded',()=>{
  if(root.dataset.otpBoot==='pending'){
   if(x&&document.querySelector('main .hero h1')?.textContent!==x.hero){
    root.lang='en';root.dir='ltr';document.title=oldTitle;
   }
   finish();
  }
 },{once:true});
})();
