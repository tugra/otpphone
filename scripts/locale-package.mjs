// Build localized runtime and reference pages from reviewed source dictionaries.
// Review editions are never copied by default; source JSON is never a runtime asset.
const base='https://tugrateng.com/otpphone/';
const sources={whitepaper:'whitepaper/index.html',research:'research/en/index.html',provisioning:'provisioning/en/index.html','technical-register':'technical-register/index.html'};
const kinds=Object.keys(sources);
const route=(kind,code)=>kind+'/'+(['whitepaper','technical-register'].includes(kind)&&code==='en'?'':code+'/');
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const json=x=>JSON.stringify(x).replace(/</g,'\\u003c');
const parse=(read,path)=>JSON.parse(read(path));
const shape=x=>Array.isArray(x)?x.map(shape):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,shape(x[k])])):typeof x;
const mainOf=h=>h.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
const tags=s=>[...s.matchAll(/<[^>]+>/g)].map(m=>m[0]);
const leaves=s=>[...s.matchAll(/>([^<>]+)</g)].filter(m=>m[1].trim()).length;
export function releaseCodes(read,review=false){
 const m=parse(read,'localization/releases.json');
 if(!Array.isArray(m.active)||!Array.isArray(m.review)||[...m.active,...m.review].some(c=>!/^[a-z]{2}$/.test(c)||['en','tr'].includes(c))||new Set([...m.active,...m.review]).size!==m.active.length+m.review.length)throw Error('Invalid locale manifest');
 return ['en','tr',...m.active,...(review?m.review:[])];
}
export function publishedReferences(read){
 return releaseCodes(read).flatMap(code=>kinds.map(kind=>route(kind,code)));
}
export function referenceAlternates(html,name,read){
 const kind=kinds.find(k=>releaseCodes(read,true).some(c=>route(k,c)+'index.html'===name));
 if(!kind)return html;
 const links=[...releaseCodes(read).map(c=>[c,base+route(kind,c)]),['x-default',base+route(kind,'en')]].map(([c,u])=>'<link rel="alternate" hreflang="'+c+'" href="'+u+'">').join('');
 return html.replace(/<link rel="alternate"[^>]*>/g,'').replace('</head>',links+'</head>');
}
// A phased research content release does not deactivate any website locale.
// Each provisioning edition must match its own explicitly selected source shape.
export function provisioningReferenceMain(read,code,current){
 const m=parse(read,'localization/kdc-research/releases.json');
 const all=releaseCodes(read,true),valid=Array.isArray(m.active)&&Array.isArray(m.legacy);
 if(!valid||m.version!==1||!m.active.includes('en')||!m.active.includes('tr')||new Set([...m.active,...m.legacy]).size!==all.length||m.active.length+m.legacy.length!==all.length||[...m.active,...m.legacy].some(c=>!all.includes(c)))throw Error('Invalid KDC research edition manifest');
 if(m.active.includes(code))return current;
 if(!m.legacy.includes(code))throw Error('Unknown KDC research edition '+code);
 const old=parse(read,'localization/kdc-research/legacy-en.json');
 if(typeof old.main!=='string'||old.main.includes('class="kdc-research"')||!old.main.includes('class="kdc-architecture pv-architecture"'))throw Error('Invalid legacy provisioning source');
 return old.main;
}
export function localeFiles(read,review=false){
 const codes=releaseCodes(read,review).slice(2),packs={},files={};
 if(!codes.length)return files;
 const w={};new Function('window',read('narrative.js'))(w);
 for(const code of codes){
  const narrative=parse(read,'localization/'+code+'.json'),ui=parse(read,'localization/'+code+'/shared-ui.json');
  if(JSON.stringify(shape(narrative))!==JSON.stringify(shape(w.OTPNarrative.en))||!ui.labels||!ui.overview||!ui.inline)throw Error('Incomplete locale '+code);
  packs[code]={narrative,ui};
  for(const kind of kinds){
   const source=read(sources[kind]),d=parse(read,'localization/'+code+'/'+kind+'.json'),original=kind==='provisioning'?provisioningReferenceMain(read,code,mainOf(source)):mainOf(source);
   if(d.source!=='R3.34'||d.kind!==kind||!d.title||!d.description||JSON.stringify(tags(original))!==JSON.stringify(tags(d.main))||leaves(original)!==leaves(d.main)||d.leaves!==leaves(original))throw Error('Incomplete reference '+code+'/'+kind);
   if(kind==='technical-register'&&d.main.includes('>Original documentation ↗</a>'))throw Error('Untranslated source link label '+code);
   let h=source.replace(/<main\b([^>]*)>[\s\S]*?<\/main>/,(_,attrs)=>'<main'+attrs+'>'+d.main+'</main>');
   const root='../../',target=base+route(kind,code);
   h=h.replace(/<html lang="en">/,'<html lang="'+code+'" dir="'+(['ar','he','fa'].includes(code)?'rtl':'ltr')+'">').replace(/<title>[\s\S]*?<\/title>/,'<title>'+esc(d.title)+'</title>').replace(/(<meta name="description" content=")[^"]*"/,(_,a)=>a+esc(d.description)+'"');
   h=h.replace(/<link rel="alternate"[^>]*>/g,'').replace(/(<link rel="canonical" href=")[^"]*"/,(_,a)=>a+target+'"');
   h=h.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(_,raw)=>{const x=JSON.parse(raw);Object.assign(x,{headline:d.title,description:d.description,url:target,inLanguage:code});return '<script type="application/ld+json">'+json(x)+'</script>'});
   for(const [prop,val] of Object.entries({'og:title':d.title,'og:description':d.description,'og:url':target}))h=h.replace(new RegExp('(<meta property="'+prop+'" content=")[^"]*"'),(_,a)=>a+esc(val)+'"');
   // Source reference links are root-relative via ../ or ../../. Preserve external sources.
   h=h.replace(/\b(href|src)="([^"]+)"/g,(match,attr,value)=>{
    if(value.startsWith(base+'?lang=en'))return attr+'="'+root+value.slice(base.length).replace('?lang=en','?lang='+code)+'"';
    if(!value.startsWith('../'))return match;
    const rel=value.replace(/^(?:\.\.\/)+/,''),path=rel.split(/[?#]/)[0],ref=kinds.find(k=>path===route(k,'en')||path===sources[k]);
    if(ref)return attr+'="'+root+route(ref,code)+(rel.includes('#')?'#'+rel.split('#')[1]:'')+'"';
    return attr+'="'+root+rel.replace(/^\?lang=en/,'?lang='+code)+'"';
   });
   h=h.replace(/data-root="[^"]*"/,'data-root="'+root+'"');
   h=h.replace(/(<a id="skip"[^>]*>)[^<]+/g,(_,a)=>a+esc(narrative.skip)).replace(/(<nav id="nav" aria-label=")[^"]*("[^>]*>)[\s\S]*?<\/nav>/,(_,a,b)=>a+esc(ui.inline.navigation)+b+ui.labels.nav.map((v,i)=>'<a href="'+root+'?lang='+code+'#'+['why','math','device','keys','research'][i]+'">'+esc(v)+'</a>').join('')+'</nav>').replace(/(<button id="chapter-menu"[^>]*>)[^<]+/,(_,a)=>a+esc(ui.labels.menu)).replace(/(<label class="sr" for="language">)[^<]+/,(_,a)=>a+esc(ui.labels.language)).replace(/<select id="language">[\s\S]*?<\/select>/,'<select id="language"><option value="'+code+'">'+code.toUpperCase()+'</option></select>').replace(/(<button id="theme"[^>]*aria-label=")[^"]*"/,(_,a)=>a+esc(ui.labels.theme)+'"').replace(/aria-label="Register sections"/g,'aria-label="'+esc(ui.inline.sections)+'"');
   if(review)h=h.replace('</head>','<meta name="robots" content="noindex,nofollow"></head>');
   files[route(kind,code)+'index.html']=h;
  }
 }
 files['locale-runtime.js']="'use strict';\nwindow.OTPLocaleRuntime="+json({codes,packs,review})+";\nif(window.OTPNarrative)for(const code of window.OTPLocaleRuntime.codes)window.OTPNarrative[code]=window.OTPLocaleRuntime.packs[code].narrative;\n";
 return files;
}
export function injectLocaleRuntime(html,root,review){
 let out=html.replace(/<script defer src="[^"]*shared-ui\.js"><\/script>/,m=>'<script defer src="'+root+'locale-runtime.js"></script>'+m);
 if(out===html)throw Error('Missing shared runtime');
 if(review&&!out.includes('name="robots"'))out=out.replace('</head>','<meta name="robots" content="noindex,nofollow"></head>');
 return out;
}


// The V2 overlay is deliberately a separate catalog; legacy text and references stay unchanged.
export function v2Catalog(read,review=false){
 const release=releaseCodes(read,review),manifest=parse(read,'localization/v2/releases.json'),done=manifest.completed;
 if(!Array.isArray(done)||new Set(done).size!==done.length||done.some(c=>!release.includes(c))||!done.includes('en')||!done.includes('tr'))throw Error('Invalid V2 completion manifest');
 // Explicit phased activation: preserve V1 for every language not admitted to V2.
 // Completion and activation are independent. Review may exercise all completed translations.
 const active=manifest.active;
 if(active!==undefined&&(!Array.isArray(active)||new Set(active).size!==active.length||active.some(c=>!done.includes(c))||!active.includes('en')||!active.includes('tr')))throw Error('Invalid V2 activation manifest');
 if(active===undefined&&!review&&release.some(c=>!done.includes(c)))throw Error('V2 release blocked: missing locales '+release.filter(c=>!done.includes(c)).join(', '));
 const source=parse(read,'localization/v2/en.json'),result={};
 const tokens=s=>[...s.matchAll(/\{([a-z]+)\}/g)].map(m=>m[1]).sort().join(',');
 const validate=(a,b,k)=>{if(typeof a==='string'){if(typeof b!=='string'||!b.trim()||tokens(a)!==tokens(b)||/[<>]/.test(b))throw Error('Invalid V2 copy '+k);return}if(!b||JSON.stringify(Object.keys(a).sort())!==JSON.stringify(Object.keys(b).sort()))throw Error('V2 shape '+k);for(const key of Object.keys(a))validate(a[key],b[key],k+'.'+key)};
 const diagrams=parse(read,'localization/v2/security-diagram.json'),diagramKeys=["power","today","strong","unlimited","shortKey","algorithm","stream","randomness","fresh","data","search","limited","more","exhaustive","schematic"];
 if(Object.keys(diagrams).length!==release.length||release.some(c=>!Object.hasOwn(diagrams,c)))throw Error('Security diagram locale coverage');
 for(const code of done){const pack=parse(read,'localization/v2/'+code+'.json');validate(source,pack,code);const diagram=diagrams[code];if(Object.keys(diagram).sort().join(',')!==[...diagramKeys].sort().join(','))throw Error('Security diagram shape '+code);for(const key of diagramKeys)validate(diagrams.en[key],diagram[key],code+'.diagram.'+key);result[code]={...pack,diagram}}
 return review||active===undefined?result:Object.fromEntries(active.map(c=>[c,result[c]]));
}
export function v2CopyRuntime(read,review=false){
 const source=read('v2-copy.js'),marker='/*OTP_V2_COPY*/{}';if(source.split(marker).length!==2)throw Error('Missing V2 copy marker');
 return source.replace(marker,()=>json(v2Catalog(read,review)));
}

// Build only first-screen copy, not full dictionaries. The same manifest drives the app.
export function firstPaintRuntime(read,review=false){
 const w={};new Function('window',read('narrative.js'))(w);new Function('window',read('otp-model.js'))(w);new Function('window',read('shared-ui.js'))(w);
 const labels=Object.fromEntries(w.OTPLearning.locales.map(x=>[x.code,x.label]));
 const catalog={},v2=v2Catalog(read,review);
 for(const code of releaseCodes(read,review)){
  const x=w.OTPNarrative[code]||parse(read,'localization/'+code+'.json');
  const navigation=['en','tr'].includes(code)?w.OTPShared.inline(code).navigation:parse(read,'localization/'+code+'/shared-ui.json').inline.navigation;
  const entry={label:labels[code],navigation};
  for(const key of ['title','hero','lead','concept','skip','language','chapterMenu','theme']){
   if(typeof x[key]!=='string'||!x[key])throw Error('Missing first-screen '+code+'/'+key);
   entry[key]=x[key];
  }
  if(v2[code])Object.assign(entry,{title:v2[code].hero.title,hero:v2[code].hero.headline,lead:v2[code].hero.lead,v2:true});
  if(!entry.label||!navigation||x.links.length<4)throw Error('Invalid first-screen '+code);
  entry.links=['whitepaper','research','provisioning','technical-register'].map((kind,i)=>[x.links[i][0],route(kind,code)]);
  catalog[code]=entry;
 }
 const source=read('first-paint.js'),marker='/*OTP_FIRST_PAINT_CATALOG*/{}';
 if(source.split(marker).length!==2)throw Error('Missing first-paint catalog marker');
 return source.replace(marker,()=>json(catalog));
}
