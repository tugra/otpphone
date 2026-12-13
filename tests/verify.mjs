import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {releaseCodes,publishedReferences,v2Catalog} from '../scripts/locale-package.mjs';
const url=p=>new URL('../'+p,import.meta.url);
const read=p=>readFileSync(url(p),'utf8');
const w={};
for(const p of ['otp-model.js','lifecycle.js','media-model.js','register-data.js'])new Function('window',read(p))(w);
const M=w.OTPLearning,L=w.OTPLifecycle,P=w.OTPMedia,R=w.OTPRegisterData;
const manifest=JSON.parse(read('localization/v2/releases.json'));
const codes=releaseCodes(read);
assert.equal(codes.length,41);
assert.deepEqual([...manifest.active].sort(),[...codes].sort());
assert.deepEqual([...manifest.completed].sort(),[...codes].sort());
assert.deepEqual(Object.keys(v2Catalog(read)).sort(),[...codes].sort());
assert.equal(new Set(publishedReferences(read)).size,164);
assert.deepEqual(M.locales.map(x=>x.code).sort(),[...codes].sort());

const additions=JSON.parse(read('register-additions.json'));
const counts=[R.requirements.length,R.parts.length,R.connections.length,R.cases.length,R.sources.length];
for(const x of additions){
 assert.ok(Number.isInteger(x.group)&&x.group>=0&&x.group<counts.length);
 counts[x.group]++;
 assert.equal(x.en.link,x.tr.link);
 assert.equal(x.en.fields.length,x.tr.fields.length);
 assert.ok(x.en.title.trim()&&x.tr.title.trim());
}
assert.deepEqual(counts,[13,17,10,19,117]);
const sources=[...R.sources.map(s=>s[5]),...additions.filter(x=>x.group===4).map(x=>x.en.link)];
assert.ok(R.sources.every(s=>s.length===6));
assert.ok(sources.every(s=>typeof s==='string'&&s.startsWith('https://')));
assert.equal(new Set(sources).size,117);
assert.ok(R.cases.every(c=>c.length===16&&sources.includes(c[15])));

// Check current illustrative models, never actual secrets or a production protocol.
for(let c=0;c<16;c++){
 const rows=M.proof(c);
 assert.equal(rows.length,16);
 assert.equal(new Set(rows.map(x=>x.key)).size,16);
 for(const x of rows)assert.equal(x.message^x.key,c);
}
for(const mode of ['normal','tamper','replay']){
 const r=L.journey(mode);
 assert.equal(r.verdict,({normal:'accepted',tamper:'auth',replay:'replay'})[mode]);
 assert.equal(r.output,mode==='normal'?10:null);
}
const base={mode:'voice',gb:128,peers:1,reserve:10,audio:16,video:1000,minutes:60,mb:5,textBytes:500,count:1,frame:20,tag:128,chunk:4096};
const voice=P.plan(base);
assert.equal(voice.totalUsed,20160000);
assert.ok(Math.abs(voice.hours-5714.285714285714)<0.001);
let models=0;
for(const gb of [32,64,128,256,512])for(const peers of [1,2,10,50,100])for(const reserve of [0,10,20,50,90])for(const audio of [8,16,24,32,64])for(const frame of [10,20,40])for(const tag of [0,64,128]){
 const p=P.plan({...base,gb,peers,reserve,audio,frame,tag});
 assert.ok(p.allocated<=p.usable&&p.usable<=p.total);
 assert.equal(p.totalUsed,p.used+p.reverse);
 assert.equal(p.reverse,p.used);
 assert.equal(p.pair,p.direction*2);
 assert.equal(p.authentication,p.frames*tag/8);
 assert.equal(p.fits,p.used<=p.direction);
 assert.ok(Number.isFinite(p.hours)&&p.hours>=0);
 models++;
}
for(const m of read('index.html').matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)="([^"]+)"/gi)){
 if(/^https:\/\//.test(m[1]))continue;
 assert.ok(existsSync(url(m[1])),'Missing runtime dependency: '+m[1]);
}
for(const p of ["archive-chrome.css","atlas.css","atlas.js","build.css","build.js","comfort.css","content.js","device.js","edition.css","editorial.css","exhibition.css","exhibition.js","experience.css","experience.js","guide.css","guide.js","link-lab.css","link-lab.js","locale.css","locale.js","mission.css","mission.js","motion.js","physical.css","physical.js","polish.css","research.js","signature.css","site.css","site.js","story.css","story.js","studio.css","studio.js","theme.js","translation-runtime.js","vision.css","vision.js","voice.css","voice.js","assets/device-study.svg","assets/hero-device.svg","assets/studio-device.svg","tests/browser_smoke.py","tests/preview_audit.py"])assert.ok(!existsSync(url(p)),'Retired explorer source must not be restored: '+p);
assert.match(read('research-explorer.html'),/http-equiv="refresh"/);
console.log('Current research logic, 41 locale catalogs, 164 reference routes, 176 records and '+models+' voice budget configurations passed. Educational models only; not physical security evidence.');
