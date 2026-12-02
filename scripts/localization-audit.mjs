#!/usr/bin/env node
// Structural coverage only. A filled group is not proof of a linguistically reviewed, integrated edition.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const catalog={};
const w={};
const ctx=vm.createContext({window:w,document:{documentElement:{setAttribute(){}},getElementById(){return null}}});
const run=(p,patch=s=>s)=>vm.runInContext(patch(read(p)),ctx,{filename:p});
run('content.js');
catalog.COPY=w.COPY.en;
for(const [key,p] of Object.entries({OTPStudio:'studio.js',OTPStory:'story.js',OTPExperience:'experience.js',OTPResearch:'research.js',OTPExhibition:'exhibition.js',OTPAtlas:'atlas.js',OTPBuild:'build.js',OTPLink:'link-lab.js',OTPPhysical:'physical.js',OTPVoice:'voice.js',OTPVision:'vision.js',OTPGuide:'guide.js'})){
 run(p,s=>key==='OTPStory'?s.replace('window.OTPStory={markup,','window.StoryPlain={locales:plain};window.OTPStory={markup,'):key==='OTPBuild'?s.replace('window.OTPBuild={markup,','window.WireCopy={locales:WIRE_COPY};window.OTPBuild={markup,'):s);
 catalog[key]=w[key].locales.en;
}
run('device.js',s=>s.replace('window.OTPDevice={markup,update,scene};','window.OTPDevice={markup,update,scene,locales:copy};'));
catalog.OTPDevice=w.OTPDevice.locales.en;catalog.StoryPlain=w.StoryPlain.locales.en;catalog.WireCopy=w.WireCopy.locales.en;
run('theme.js',s=>s.replace('window.OTPTheme={mount,','window.ThemeCopy={locales:L};window.OTPTheme={mount,'));
catalog.ThemeCopy=w.ThemeCopy.locales.en;
// Preserve record IDs, source URLs, dates, manufacturers, formulas and other non-translatable identities in runtime data.
catalog.SourceDescriptions=w.SOURCES.map(s=>s[3]);
catalog.CaseDescriptions=w.OTPAtlas.cases.map(c=>[c[4],c[7],c[9],c[11],c[13]]);
catalog.PartDescriptions=w.OTPBuild.parts.map(p=>[p[7],p[10]]);
catalog.ConnectionDescriptions=w.OTPBuild.connections.map(p=>p[3]);
catalog.TopicDescriptions=w.OTPGuide.topics.map(t=>[t[2],t[4]]);
catalog.RequirementDescriptions=w.OTPGuide.records.map(t=>[t[2],t[4],t[6],t[8]]);
const codes='en tr de fr es it pt nl pl ru uk sv da no fi cs sk hu ro bg hr sl el et lv lt ga mt is sr bs sq ca ar zh ja ko hi id he fa'.split(' ');
const shape=x=>Array.isArray(x)?x.map(shape):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,shape(x[k])])):typeof x;
const count=x=>typeof x==='string'?1:Array.isArray(x)?x.reduce((a,b)=>a+count(b),0):x&&typeof x==='object'?Object.values(x).reduce((a,b)=>a+count(b),0):0;
const nonempty=x=>typeof x==='string'?!!x.trim():Array.isArray(x)?x.every(nonempty):x&&typeof x==='object'?Object.values(x).every(nonempty):true;
const total=Object.values(catalog).reduce((a,b)=>a+count(b),0);
const result=[];
for(const code of codes){
 const file=path.join(root,'localization',code+'.json');
 const draft=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{};
 let covered=0;const missing=[];
 for(const [key,source] of Object.entries(catalog)){
  if(!Object.hasOwn(draft,key)){missing.push(key);continue}
  if(JSON.stringify(shape(source))!==JSON.stringify(shape(draft[key]))||!nonempty(draft[key]))throw Error(code+' invalid group: '+key);
  covered+=count(draft[key]);
 }
 for(const key of Object.keys(draft))if(!Object.hasOwn(catalog,key))throw Error(code+' unknown group: '+key);
 result.push({code,stagedUnits:covered,totalUnits:total,completeGroups:Object.keys(catalog).length-missing.length,totalGroups:Object.keys(catalog).length,missing,status:code==='en'||code==='tr'?'existing interactive edition':missing.length?'incomplete draft':'structured groups filled; integration and language QA still required'});
}
if(process.argv.includes('--catalog'))console.log(JSON.stringify(catalog,null,2));
else if(process.argv.includes('--json'))console.log(JSON.stringify({total,groups:Object.fromEntries(Object.entries(catalog).map(([k,v])=>[k,count(v)])),locales:result},null,2));
else {console.log('Structured localization units per language: '+total);for(const l of result)console.log(l.code.padEnd(3),String(l.stagedUnits).padStart(4)+'/'+l.totalUnits,l.completeGroups+'/'+l.totalGroups,l.status);}
