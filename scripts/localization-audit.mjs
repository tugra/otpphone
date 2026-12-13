#!/usr/bin/env node
// Active R3.34 narrative source, not retired explorer dictionaries.
import fs from 'node:fs';
import vm from 'node:vm';
import {provisioningReferenceMain} from './locale-package.mjs';
const root=new URL('../',import.meta.url);
const read=p=>fs.readFileSync(new URL(p,root),'utf8');
const w={};vm.runInNewContext(read('narrative.js'),{window:w});
const catalog=w.OTPNarrative.en;
// The language catalog is defined once, by the learning model.
vm.runInNewContext(read('otp-model.js'),{window:w});
const codes=w.OTPLearning.locales.map(l=>l.code);
if(new Set(codes).size!==codes.length||codes.some(c=>!/^[a-z]{2}$/.test(c))||!codes.includes('en')||!codes.includes('tr'))throw Error('Invalid learning locale catalog');
const shape=x=>Array.isArray(x)?x.map(shape):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,shape(x[k])])):typeof x;
const count=x=>typeof x==='string'?1:Array.isArray(x)?x.reduce((a,b)=>a+count(b),0):x&&typeof x==='object'?Object.values(x).reduce((a,b)=>a+count(b),0):0;
const check=(source,draft,path)=>{if(JSON.stringify(shape(source))!==JSON.stringify(shape(draft)))throw Error('Shape mismatch '+path);if(typeof source==='string'){if(source.trim()&&!draft.trim())throw Error('Empty '+path);const tokens=x=>[...x.matchAll(/\[\[([^\]]+)\]\]/g)].map(m=>m[1]).sort().join(',');if(tokens(source)!==tokens(draft))throw Error('Glossary token mismatch '+path);if(/^(?:https?:\/\/|\?lang=|(?:whitepaper|research|provisioning|technical-register)\/)/.test(source)&&source!==draft)throw Error('Changed route '+path);if(/\.(?:id|n)$/.test(path)&&source!==draft)throw Error('Changed identity '+path);}else if(source&&typeof source==='object')for(const k of Object.keys(source))check(source[k],draft[k],path+'.'+k);};
const total=count(catalog);
const result=codes.map(code=>{const file=new URL('localization/'+code+'.json',root),draft=code==='en'||code==='tr'?w.OTPNarrative[code]:fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{};let stagedUnits=0;const missing=[];for(const [k,s] of Object.entries(catalog)){if(!Object.hasOwn(draft,k)){missing.push(k);continue}if(code!=='tr')check(s,draft[k],code+'.'+k);else if(JSON.stringify(shape(s))!==JSON.stringify(shape(draft[k])))throw Error('TR shape '+k);stagedUnits+=count(draft[k]);}for(const k of Object.keys(draft))if(!Object.hasOwn(catalog,k))throw Error('Unknown group '+code+'.'+k);return {code,stagedUnits,totalUnits:total,missing,status:['en','tr'].includes(code)?'frozen source edition':missing.length?'inactive draft':'narrative filled; references, integration and QA pending'};});
// Staged reference drafts preserve all source tags, anchors, links and text positions.
const referenceDrafts={};
const refSources={whitepaper:'whitepaper/index.html',provisioning:'provisioning/en/index.html',research:'research/en/index.html','technical-register':'technical-register/index.html'};
const mainOf=html=>html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
const tags=s=>[...s.matchAll(/<[^>]+>/g)].map(m=>m[0]);
const leaves=s=>[...s.matchAll(/>([^<>]+)</g)].filter(m=>m[1].trim()).length;
for(const code of codes.filter(c=>c!=='en'&&c!=='tr')){
 const info={};
 for(const [kind,path] of Object.entries(refSources)){
  const file=new URL('localization/'+code+'/'+kind+'.json',root);if(!fs.existsSync(file))continue;
  const d=JSON.parse(fs.readFileSync(file,'utf8')),source=kind==='provisioning'?provisioningReferenceMain(read,code,mainOf(read(path))):mainOf(read(path));
  if(d.source!=='R3.34'||d.kind!==kind||!d.title?.trim()||!d.description?.trim()||!source||typeof d.main!=='string'||JSON.stringify(tags(source))!==JSON.stringify(tags(d.main))||leaves(source)!==d.leaves||leaves(d.main)!==d.leaves)throw Error('Invalid staged reference '+code+'/'+kind);
  info[kind]=d.leaves;
 }
 const file=new URL('localization/'+code+'/shared-ui.json',root);
 if(fs.existsSync(file)){
  const d=JSON.parse(fs.readFileSync(file,'utf8')),shared=read('shared-ui.js');
  const labels=new Function('return '+shared.slice(shared.indexOf('const L=')+8,shared.indexOf(';\nconst text=')))();
  const overview=JSON.parse(shared.slice(shared.indexOf('const R=')+8,shared.indexOf(';\nfunction referenceOverview')));
  if(d.source!=='R3.34'||JSON.stringify(shape(labels.en))!==JSON.stringify(shape(d.labels))||JSON.stringify(shape(overview.en))!==JSON.stringify(shape(d.overview)))throw Error('Invalid staged shared UI '+code);
  const inline=['previous','next','whitepaper','research','provisioning','technical-register','back','contents','sections','expand','collapse','navigation'];
  if(Object.keys(d.inline).sort().join(',')!==inline.sort().join(',')||Object.values(d.inline).some(x=>typeof x!=='string'||!x.trim()))throw Error('Invalid staged inline UI '+code);
  info.sharedUI=count(d.labels)+count(d.overview)+count(d.inline);
 }
 const partial=new URL('localization/'+code+'/register-partial.json',root);
 if(fs.existsSync(partial)){
  const d=JSON.parse(fs.readFileSync(partial,'utf8'));
  const source=[...mainOf(read(refSources['technical-register'])).matchAll(/<article>([\s\S]*?)<\/article>/g)].map(m=>({title:m[1].match(/<h3>(.*?)<\/h3>/)[1],fields:[...m[1].matchAll(/<dt><strong>(.*?)<\/strong><\/dt><dd>(.*?)<\/dd>/g)].map(x=>[x[1],x[2]]),link:m[1].match(/<a href="([^"]+)"/)?.[1]||''}));
  if(d.source!=='R3.34'||d.kind!=='technical-register'||d.totalRecords!==source.length||d.translatedRecords!==d.entries.length||d.entries.length>source.length||new Set(d.entries.map(e=>e.index)).size!==d.entries.length)throw Error('Invalid register draft '+code);
  for(const e of d.entries){const s=source[e.index],t=e.target;if(!Number.isInteger(e.index)||!s||JSON.stringify(e.source)!==JSON.stringify(s)||!t.title?.trim()||t.link!==s.link||t.fields.length!==s.fields.length||t.fields.some(([k,v],i)=>k!==d.labels[s.fields[i][0]]||typeof v!=='string'||!v.trim()))throw Error('Register record mismatch '+code+'/'+e.index);}
  info.registerRecords=d.entries.length;info.registerTotal=source.length;
 }
 if(Object.keys(info).length)referenceDrafts[code]=info;
}
// No incomplete dictionary may enter the review or active release manifest.
const manifest=JSON.parse(read('localization/releases.json'));
if(!Array.isArray(manifest.active)||!Array.isArray(manifest.review)||new Set([...manifest.active,...manifest.review]).size!==manifest.active.length+manifest.review.length)throw Error('Invalid release manifest');
for(const code of [...manifest.active,...manifest.review]){
 const entry=result.find(l=>l.code===code),refs=referenceDrafts[code];
 if(!entry||['en','tr'].includes(code)||entry.missing.length||entry.stagedUnits!==total||!refs||!['whitepaper','provisioning','research','technical-register','sharedUI'].every(k=>Number.isInteger(refs[k])&&refs[k]>0))throw Error('Incomplete release locale '+code);
}
if(process.argv.includes('--catalog'))console.log(JSON.stringify(catalog,null,2));else if(process.argv.includes('--json'))console.log(JSON.stringify({total,groups:Object.fromEntries(Object.entries(catalog).map(([k,v])=>[k,count(v)])),locales:result,referenceDrafts},null,2));else{console.log('Active narrative units per locale (including identifiers; reference pages and shared UI tracked separately): '+total);for(const l of result)console.log(l.code,l.stagedUnits+'/'+total,l.status,referenceDrafts[l.code]||'');}
