import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(read('register-data.js'),ctx);vm.runInContext(read('content.js'),ctx);
const {COPY,SOURCES}=ctx.window;
function shape(x){if(Array.isArray(x))return x.map(shape);if(x&&typeof x==='object')return Object.fromEntries(Object.keys(x).sort().map(k=>[k,shape(x[k])]));return typeof x}
assert.equal(JSON.stringify(shape(COPY.en)),JSON.stringify(shape(COPY.tr)));
assert.ok(SOURCES.every(s=>s.length===6&&s[5].startsWith('https://')));
assert.equal(new Set(SOURCES.map(s=>s[5])).size,SOURCES.length);
class Fake{constructor(){this.innerHTML='';this.textContent='';this.value='';this.style={};this.children=Array.from({length:8},()=>({focus(){}}))}setAttribute(){}focus(){}querySelectorAll(){return []}querySelector(){return {focus(){}}}addEventListener(k,f){this[k]=f}}
const nodes=new Map(),node=id=>{if(!nodes.has(id))nodes.set(id,new Fake());return nodes.get(id)};
const document={getElementById:node,querySelector:node,documentElement:{lang:'',scrollHeight:2000},title:''};
const listeners={};Object.assign(ctx,{COPY,SOURCES,document,addEventListener:(k,f)=>listeners[k]=f,innerHeight:800,scrollY:600});
vm.runInContext(read('research.js'),ctx);
const {math,locales}=ctx.window.OTPResearch;
assert.equal(JSON.stringify(shape(locales.en)),JSON.stringify(shape(locales.tr)));
assert.equal(math.enumerate().length,16);
assert.equal(new Set(math.enumerate().map(row=>row[1])).size,16);
for(const [m,k] of math.enumerate()) assert.equal(m^k,10);
const reused=math.reuse(true),fresh=math.reuse(false);
assert.equal(reused[6],reused[7]);assert.notEqual(fresh[6],fresh[7]);
for(let g=0;g<17;g++){assert.equal(math.matches(g).length,1);for(const [a,b] of math.matches(g)){assert.equal(math.tag(a,b,3),5);assert.equal(math.tag(a,b,8),g)}}
vm.runInContext(read('experience.js'),ctx);
const xp=ctx.window.OTPExperience;
assert.equal(JSON.stringify(shape(xp.locales.en)),JSON.stringify(shape(xp.locales.tr)));
assert.ok(xp.matchesSource(["Citizen Lab","Pegasus"],"citizen pegasus"));
assert.ok(xp.matchesSource(["Güvenlik","Şifreleme"],"guvenlik sifreleme"));
assert.ok(!xp.matchesSource(["Shannon"],"pegasus"));
vm.runInContext(read('exhibition.js'),ctx);
const ex=ctx.window.OTPExhibition;
assert.equal(JSON.stringify(shape(ex.locales.en)),JSON.stringify(shape(ex.locales.tr)));
for(let mode=0;mode<3;mode++)for(let step=0;step<5;step++){
const v=ex.model(mode,step);assert.equal(v.c,0xec);assert.equal(v.accepted,step===4&&mode!==2);assert.equal(v.recovered,v.accepted?0x41:null);assert.equal(v.wire,mode===2&&step>=3?0xed:0xec);
}
vm.runInContext(read('atlas.js'),ctx);
const atlas=ctx.window.OTPAtlas;
assert.equal(JSON.stringify(shape(atlas.locales.en)),JSON.stringify(shape(atlas.locales.tr)));
assert.equal(atlas.cases.length,19);assert.equal(SOURCES.length,64);assert.ok(atlas.cases.every(c=>SOURCES.some(s=>s[5]===c[15])));
assert.equal(atlas.visible(1).length,9);
assert.equal(atlas.visible(3).length,3);assert.equal(atlas.visible(4).length,1);
for(let cat=0;cat<5;cat++)for(const latest of [true,false]){
 const rows=atlas.visible(cat).sort((a,b)=>latest?b.v[0].localeCompare(a.v[0]):a.v[0].localeCompare(b.v[0]));
 const visited=[];
 for(let start=0;start<rows.length;start+=6){const page=atlas.pageRows(rows,rows[start].i);assert.equal(page.start,start);assert.ok(page.rows.length<=6);visited.push(...page.rows.map(r=>r.i));}
 assert.equal(visited.join(","),rows.map(r=>r.i).join(","));
 for(const row of rows){const page=atlas.pageRows(rows,row.i);assert.ok(page.rows.some(r=>r.i===row.i));}
}
for(let i=0;i<=16;i++){const v=atlas.model(i);assert.equal(v.otp,16);assert.equal(v.remaining,i===16?1:16-i);}
assert.ok(!read('studio.js').includes('ResizeObserver'));
assert.ok(!read('studio.js').includes('setProperty'));
assert.ok(read('research-explorer.html').includes('id="site-header"'));
vm.runInContext(read('studio.js'),ctx);
assert.equal(JSON.stringify(shape(ctx.window.OTPStudio.locales.en)),JSON.stringify(shape(ctx.window.OTPStudio.locales.tr)));
vm.runInContext(read('device.js'),ctx);
const device=ctx.window.OTPDevice;assert.equal(device.scene(0).rearOpacity,.08);assert.equal(device.scene(1).spread,1);assert.equal(device.scene(1).black,0);assert.equal(device.scene(.55).face,0);for(const p of [.55,.75,1])for(const layer of ['face','red','optical','black'])assert.equal(device.scene(p)[layer],0);assert.equal(device.scene(1).pulse,1);assert.match(device.markup('tr'),/product-exploded/);
vm.runInContext(read('build.js'),ctx);
const build=ctx.window.OTPBuild;
assert.equal(JSON.stringify(shape(build.locales.en)),JSON.stringify(shape(build.locales.tr)));
assert.equal(build.parts.length,15);assert.equal(build.visible(1).length,6);assert.equal(build.visible(2).length,3);assert.equal(build.visible(3).length,4);assert.equal(build.visible(4).length,2);
assert.equal(build.model(-1).stage,0);assert.equal(build.model(9).stage,4);assert.ok(!build.model(0).red);assert.ok(build.model(2).optical);assert.ok(!build.model(2).black);assert.ok(build.model(4).test);
assert.match(build.graphic('tr',4),/bench-layer test installed/);assert.equal(build.connections.length,10);
vm.runInContext(read('link-lab.js'),ctx);
const link=ctx.window.OTPLink;
assert.equal(JSON.stringify(shape(link.locales.en)),JSON.stringify(shape(link.locales.tr)));
const voice=link.model();
assert.equal(voice.payload,40);assert.equal(voice.wire,80);assert.equal(voice.secret,56);assert.equal(voice.line,40000);assert.equal(voice.secretHour,20160000);assert.ok(Math.abs(voice.hours-5714.285714285714)<1e-8);
assert.ok(link.model({rate:64,frame:10,header:32,tag:32,over:32,baud:57600}).utilization>100);
assert.equal(link.model({rate:-99}).rate,16);
assert.equal(link.allocation(-1).cursor,0);assert.equal(link.allocation(3).blocks.filter(v=>v==="reserved").length,4);
assert.equal(link.allocation(1).cursor,8);assert.ok(!link.allocation(1).reuse);assert.ok(link.allocation(2).reuse);assert.equal(link.allocation(2).blocks.filter(v=>v==="reused").length,4);
assert.equal(link.allocation(1).events.map(e=>e[0]).join(","),"reserve,emit,reserve,crash");
assert.equal(link.allocation(2).events.map(e=>e[0]).join(","),"reserve,emit,rollback,reserve,emit");
let combinations=0;
function walkLink(keys,config={}){if(keys.length){const [key,...rest]=keys;for(const v of link.allowed[key])walkLink(rest,{...config,[key]:v});return}const m=link.model(config);assert.ok(m.wire>=m.secret&&m.secret>=m.payload);assert.ok(m.hours>0&&Number.isFinite(m.hours));assert.ok(Math.abs(m.serialMs*m.fps/10-m.utilization)<1e-9);assert.ok(Math.abs(m.hours*m.secretHour-m.usable)<.01);combinations++}
walkLink(Object.keys(link.allowed));assert.equal(combinations,96000);
vm.runInContext(read('physical.js'),ctx);
const physical=ctx.window.OTPPhysical;
assert.equal(JSON.stringify(shape(physical.locales.en)),JSON.stringify(shape(physical.locales.tr)));
const energy=physical.power();
assert.ok(Math.abs(energy.red-6.020833333333333)<1e-8);
assert.ok(Math.abs(energy.black-5.41875)<1e-8);
assert.equal(energy.limiting,"BLACK");
assert.equal(physical.power({redCap:10,blackCap:10,redLoad:1.2,blackLoad:2}).limiting,"BLACK");
const ram=physical.memory();
assert.equal(ram.displayBytes,25600);assert.equal(ram.pcm,2560);
assert.equal(ram.total,355840);assert.equal(physical.memory({display:1}).displayBytes,307200);
assert.equal(physical.memory({display:2}).displayBytes,614400);
assert.ok(physical.memory({display:2,codec:384,system:384}).left<0);
let physicalChecks=0;
function walkPhysical(allowed,fn,check,keys=Object.keys(allowed),config={}){if(keys.length){const [k,...rest]=keys;for(const v of allowed[k])walkPhysical(allowed,fn,check,rest,{...config,[k]:v});return}check(fn(config));physicalChecks++}
walkPhysical(physical.powerAllowed,physical.power,m=>{assert.ok(m.hours>0&&Number.isFinite(m.hours));assert.equal(m.hours,Math.min(m.red,m.black));assert.ok(m.inputWatts>=m.redLoad+m.blackLoad);});
walkPhysical(physical.memoryAllowed,physical.memory,m=>{assert.equal(m.total,m.displayBytes+m.pcm+m.codecBytes+m.systemBytes);assert.equal(m.left+m.total,m.nominal);});
assert.equal(physicalChecks,7168);
vm.runInContext(read('guide.js'),ctx);
const guide=ctx.window.OTPGuide;
assert.equal(JSON.stringify(shape(guide.locales.en)),JSON.stringify(shape(guide.locales.tr)));
assert.equal(guide.topics.length,23);assert.equal(new Set(guide.topics.map(t=>t[0])).size,23);
// Search is a pure helper and must work before the optional translation runtime loads.
assert.equal(ctx.window.OTPTranslations,undefined);
assert.equal(guide.matching("Raspberry Pi",-1,"en").length,1);
assert.equal(guide.matching("Raspberry Pi",-1,"tr").length,1);
assert.equal(guide.matching("Raspberry Pi",-1,"fr").length,1);
assert.equal(guide.matching("Raspberry Pi").length,1);assert.equal(guide.matching("bagimsiz guc").length,1);
assert.equal(guide.matching("not-a-real-topic").length,0);
assert.equal(guide.matching("",2).length,6);
assert.equal(guide.records.length,12);assert.equal(new Set(guide.records.map(r=>r[0])).size,12);
assert.ok(guide.records.every(r=>r.length===11&&guide.topics.some(t=>t[0]===r[10])));
vm.runInContext(read('story.js'),ctx);
const story=ctx.window.OTPStory;
assert.equal(JSON.stringify(shape(story.locales.en)),JSON.stringify(shape(story.locales.tr)));
assert.equal(story.scene(0).stage,0);assert.equal(story.scene(.5).stage,1);assert.equal(story.scene(1).stage,2);
assert.equal(story.scene(1).travel,1);for(const word of ["MEET","WAIT","GEL!","DUR!"]){const v=story.wordModel(word);assert.equal(v.cipher.join(","),"113,41,180,13");assert.equal(v.cipher.map((c,i)=>String.fromCharCode(c^v.key[i])).join(""),word)}assert.equal(story.scene(-1).separation,0);
vm.runInContext(read('theme.js'),ctx);
vm.runInContext(read('motion.js'),ctx);
const theme=ctx.window.OTPTheme,motion=ctx.window.OTPMotion;
assert.equal(theme.resolve("system",true),"dark");assert.equal(theme.resolve("system",false),"light");assert.equal(theme.resolve("light",true),"light");assert.equal(theme.resolve("invalid",true),"dark");
assert.equal(motion.frame(300,360,800).opacity,1);assert.ok(motion.frame(760,820,800).y>0);assert.ok(motion.frame(40,100,800).y<0);

// R1.6: test the actual last-loaded theme tokens, not a copied palette.
const comfort=read('comfort.css');
const paletteBlocks=[comfort.match(/:root\{(--theme-bg:[^}]+)\}/),comfort.match(/:root\[data-theme="dark"\]\{(--theme-bg:[^}]+)\}/)];
const luma=hex=>{const c=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722};
const contrast=(a,b)=>(Math.max(luma(a),luma(b))+.05)/(Math.min(luma(a),luma(b))+.05);
let contrastChecks=0;
for(const block of paletteBlocks){assert.ok(block);const p=Object.fromEntries(Array.from(block[1].matchAll(/--theme-([\w-]+):(#[0-9a-f]{6})\b/g),m=>[m[1],m[2]]));
 for(const fg of ['text','muted','accent'])for(const bg of ['bg','surface','soft']){assert.ok(contrast(p[fg],p[bg])>=4.5,fg+'/'+bg);contrastChecks++}
 for(const fg of ['canvas-text','canvas-muted','canvas-accent'])for(const bg of ['canvas','canvas-surface','canvas-selected']){assert.ok(contrast(p[fg],p[bg])>=4.5,fg+'/'+bg);contrastChecks++}
 for(const bg of ['bg','surface','soft']){assert.ok(contrast(p.control,p[bg])>=3);contrastChecks++}
 for(const bg of ['canvas','canvas-surface']){assert.ok(contrast(p['canvas-line'],p[bg])>=3);contrastChecks++}
 assert.ok(contrast(p.action,p['on-action'])>=4.5);assert.ok(contrast(p.accent,p['on-accent'])>=4.5);contrastChecks+=2;
}
assert.equal(contrastChecks,50);
for(const block of paletteBlocks){const p=Object.fromEntries(Array.from(block[1].matchAll(/--theme-([\w-]+):(#[0-9a-f]{6})\b/g),m=>[m[1],m[2]]));for(const key of ['bg','surface','soft','canvas','canvas-surface']){const rgb=p[key].slice(1).match(/../g).map(v=>parseInt(v,16));assert.ok(Math.max(...rgb)-Math.min(...rgb)<=12,"neutral surface "+key)}assert.ok(luma(p.bg)>.02&&luma(p.bg)<.85);}
assert.ok(comfort.includes('.studio-art{border:0;'));assert.ok(comfort.includes('.case-detail .case-link{')&&comfort.includes('background:var(--theme-action);color:var(--theme-on-action)'));assert.ok(comfort.includes('.case-list{max-height:none;overflow:visible'));
assert.ok(read('research-explorer.html').indexOf('href="comfort.css"')>read('research-explorer.html').indexOf('href="guide.css"'));
assert.equal(motion.frame(760,820,800).opacity,1);assert.equal(motion.frame(40,100,800).opacity,1);

vm.runInContext(read('voice.js'),ctx);
const voiceLab=ctx.window.OTPVoice;
assert.equal(JSON.stringify(shape(voiceLab.locales.en)),JSON.stringify(shape(voiceLab.locales.tr)));
const sampleVoice=voiceLab.analyze(voiceLab.sample,150);
assert.equal(sampleVoice.total,20);assert.equal(sampleVoice.received,18);assert.equal(sampleVoice.lost,2);assert.equal(sampleVoice.late,3);assert.equal(sampleVoice.median,104);assert.equal(sampleVoice.p95,210);assert.equal(sampleVoice.missRate,25);
assert.equal(voiceLab.analyze("loss\nloss",150).p95,null);assert.equal(voiceLab.analyze("loss\nloss",150).missRate,100);
for(const bad of ["","-1","1e3","hello","600001","1,2.3","1 2"])assert.ok(voiceLab.analyze(bad,150).error);
assert.equal(voiceLab.analyze("1,5\n2.5",2).late,1);assert.equal(voiceLab.analyze("150",150).late,0);assert.ok(voiceLab.analyze("1",0).error);
for(let n=1;n<=100;n++)for(const limit of [1,10,25,50,100,200]){const raw=Array.from({length:n},(_,i)=>i%7===0?"loss":String(i)).join("\n");const a=voiceLab.analyze(raw,limit);assert.ok(a.total===n&&a.received+a.lost===n&&a.missRate>=a.lossRate&&a.missRate<=100&&a.late<=a.received);}
vm.runInContext(read('locale.js'),ctx);
const localeLib=ctx.window.OTPLocale;
assert.equal(localeLib.codes.length,12);assert.equal(localeLib.normalize("pt-BR"),"pt");assert.equal(localeLib.normalize("unknown"),null);
for(const code of localeLib.codes.filter(c=>!localeLib.isFull(c))){const p=localeLib.packs[code];assert.equal(p.length,24);assert.ok(p.every(v=>typeof v==="string"&&v.length>0));const html=localeLib.markup(code);assert.ok(html.includes(p[6])&&html.includes('?lang=en')&&html.includes('?lang=tr'));assert.equal((html.match(/class="chapter locale-chapter"/g)||[]).length,4);}
vm.runInContext(read('vision.js'),ctx);
const vision=ctx.window.OTPVision;
assert.equal(JSON.stringify(shape(vision.locales.en)),JSON.stringify(shape(vision.locales.tr)));
assert.match(vision.markup('en'),/id="provisioning"/);assert.match(vision.markup('tr'),/id="smartphone-vision"/);
vm.runInContext(read('mission.js'),ctx);
const mission=ctx.window.OTPMission;
assert.equal(JSON.stringify(shape(mission.locales.en)),JSON.stringify(shape(mission.locales.tr)));
assert.equal(mission.model(-1),0);assert.equal(mission.model(100),2);assert.equal(mission.model(1.5),0);
vm.runInContext(read('translations-de.js'),ctx);
assert.equal(JSON.stringify(ctx.window.OTPTranslationData),JSON.stringify(JSON.parse(read('localization/de.json'))));
vm.runInContext(read('translations-fr.js'),ctx);
assert.equal(JSON.stringify(ctx.window.OTPTranslationFrench),JSON.stringify(JSON.parse(read('localization/fr.json'))));
vm.runInContext(read('translation-runtime.js'),ctx);
assert.match(build.wiring('en'),/RED TX/);assert.match(build.wiring('tr'),/BLACK TX/);assert.match(build.wiring('de'),/Ausgehender Pfad/);
vm.runInContext(read('site.js'),ctx);
assert.match(node('main').innerHTML,/id="provisioning"/);assert.match(node('vision-phone-screen').innerHTML,/BLACK/);node('vision-mode-1').onclick();assert.match(node('vision-phone-screen').innerHTML,/RED/);node('vision-mode-0').onclick();
assert.match(node('main').innerHTML,/id="voice-validation"/);assert.match(node('voice-output').innerHTML,/25%/);
node('voice-data').value="loss\n100";node('voice-data').oninput();assert.match(node('voice-output').innerHTML,/50%/);node('voice-reset').onclick();assert.match(node('voice-output').innerHTML,/25%/);
assert.match(node('main').innerHTML,/editorial-note/);assert.match(node('main').innerHTML,/proof-note/);assert.ok(!node('main').innerHTML.includes("<details>"));assert.match(node('math-extra').innerHTML,/enumeration-visible/);assert.ok(!node('math-extra').innerHTML.includes("<details"));
assert.equal(theme.choose("dark"),"dark");assert.equal(theme.choose("light"),"light");theme.choose("system");
assert.match(node('main').innerHTML,/story-track/);assert.match(node('main').innerHTML,/product-exploded/);assert.match(node('main').innerHTML,/prototype-build/);assert.match(node('main').innerHTML,/link-budget/);assert.match(node('main').innerHTML,/physical-budget/);assert.match(node('main').innerHTML,/topic-guide/);assert.match(node('main').innerHTML,/requirements/);
for(const [anchor] of guide.topics)assert.equal((node('main').innerHTML.match(new RegExp('id="'+anchor+'"','g'))||[]).length,1);
assert.equal((node('guide-results').innerHTML.match(/href="#/g)||[]).length,23);
node('guide-query').value='Raspberry Pi';node('guide-query').oninput();assert.equal((node('guide-results').innerHTML.match(/href="#/g)||[]).length,1);
node('guide-clear').onclick();assert.equal((node('guide-results').innerHTML.match(/href="#/g)||[]).length,23);
assert.match(node('reg-detail').innerHTML,/Independent electrical domains/);node("reg-select").value="CR-02";node("reg-select").onchange();assert.match(node("reg-detail").innerHTML,/No reuse after interruption/);node("reg-select").value="HW-01";node("reg-select").onchange();assert.equal((node('reg-list').innerHTML.match(/data-req=/g)||[]).length,12);assert.match(node('power-output').innerHTML,/5.42 h/);assert.match(node('mem-output').innerHTML,/347.5 KiB/);node('mem-display').value='2';node('mem-display').onchange();assert.match(node('mem-output').innerHTML,/922.5 KiB/);node('mem-display').value='0';node('mem-display').onchange();assert.match(node('link-results').innerHTML,/20.16 MB/);node('alloc-reserve').onclick();assert.match(node('alloc-output').innerHTML,/alloc-reserved/);node('alloc-rollback').onclick();assert.match(node('alloc-output').innerHTML,/alloc-reused/);node('alloc-reset').onclick();assert.match(node('build-parts-grid').innerHTML,/NUCLEO-H743ZI2/);assert.match(node('build-parts-grid').innerHTML,/Raspberry Pi Zero 2 W/);assert.equal((node('build-parts-grid').innerHTML.match(/class="build-part"/g)||[]).length,15);for(let i=0;i<4;i++)node('build-next').onclick();assert.match(node('build-graphic').innerHTML,/bench-layer test installed/);node('build-prev').onclick();assert.match(node('build-graphic').innerHTML,/bench-layer test pending/);assert.equal((node('main').innerHTML.match(/class="chapter-link"/g)||[]).length,7);assert.match(node('main').innerHTML,/technical-disclosure/);
assert.match(node('case-detail').innerHTML,/AdFection/);
assert.equal(node('case-page').textContent,'1–6 / 19');
assert.equal((node('case-list').innerHTML.match(/data-case=/g)||[]).length,6);
assert.equal(node('case-prev').disabled,true);node('case-next').onclick();assert.equal(node('case-page').textContent,'7–12 / 19');
node('case-next').onclick();node('case-next').onclick();assert.equal(node('case-page').textContent,'19–19 / 19');assert.equal(node('case-next').disabled,true);
node('case-prev').onclick();node('case-prev').onclick();node('case-prev').onclick();assert.match(node('case-detail').innerHTML,/AdFection/);
node('work-slider').value='16';node('work-slider').oninput();assert.match(node('work-compare').innerHTML,/class="found"/);
assert.match(node('journey-diagram').innerHTML,/SENDER/);
assert.match(node('threat-outcomes').innerHTML,/Computational/);
for(let i=0;i<4;i++)node('journey-next').onclick();
assert.match(node('journey-diagram').innerHTML,/RECIPIENT/);
assert.match(node('journey-info').innerHTML,/Verify/);
assert.match(node('main').innerHTML,/hero-device\.svg/);
assert.match(node('main').innerHTML,/reading-paths/);assert.match(node('main').innerHTML,/Proven by math/);assert.match(node('main').innerHTML,/research-status/);
assert.match(node('network-graphic').innerHTML,/Observations/);
assert.equal((node('nav').innerHTML.match(/href="#/g)||[]).length,8);
node('menu-toggle').onclick();assert.match(node('menu-toggle').textContent,/Close menu/);
node('menu-toggle').onclick();
assert.equal(node('lang').value,'en');
node('source-search').value='Shannon';node('source-search').oninput();assert.equal((node('sources').innerHTML.match(/class="source"/g)||[]).length,1);
node('source-search').value='not-a-real-source';node('source-search').oninput();assert.match(node('sources').innerHTML,/No matching sources/);
node('source-clear').onclick();
assert.equal(document.documentElement.lang,'en');
assert.equal((node('main').innerHTML.match(/class="chapter /g)||[]).length,8);
assert.match(node('budget').innerHTML,/14\.4 MB/);
assert.match(node('secret').innerHTML,/7F 29/);
assert.match(node('secret').innerHTML,/38 66/);
assert.match(node('cutaway').innerHTML,/CONCEPT CUTAWAY/);
assert.match(node('tag-display').innerHTML,/1\/17/);
node('trace-next').onclick();assert.match(node('trace-steps').innerHTML,/aria-current="step"/);
node('alter').onclick();assert.match(node('mac').innerHTML,/10100111/);
node('lang').value='tr';node('lang').onchange();assert.equal(document.documentElement.lang,'tr');assert.equal(node('lang').value,'tr');assert.match(node('journey-diagram').innerHTML,/ALICI/);
assert.match(node('main').innerHTML,/matematikle korunur/);
assert.equal((node('main').innerHTML.match(/class="chapter /g)||[]).length,8);
node('rate').value='500';node('hours').value='2';node('rate').input();assert.match(node('budget').innerHTML,/900 MB/);
listeners.scroll();assert.equal(node('progress').style.width,'50%');
assert.equal((node('sources').innerHTML.match(/class="source"/g)||[]).length,12);
node("source-more").onclick();assert.equal((node("sources").innerHTML.match(/class="source"/g)||[]).length,24);
node("source-all").onclick();assert.equal((node("sources").innerHTML.match(/class="source"/g)||[]).length,SOURCES.length);
node("source-all").onclick();assert.equal((node("sources").innerHTML.match(/class="source"/g)||[]).length,12);
assert.match(node("main").innerHTML,/data-heading=/);assert.match(node("flow").innerHTML,/flow-symbol/);
node('lang').value='de';node('lang').onchange();assert.equal(document.documentElement.lang,'de');assert.equal((node('main').innerHTML.match(/class="chapter /g)||[]).length,8);assert.match(node('main').innerHTML,/Interaktive Vorschau/);assert.match(node('case-detail').innerHTML,/Werbung und Endgerät/);assert.match(node('build-parts-grid').innerHTML,/Entwicklungsplatine/);assert.match(node('vision-mode-description').textContent,/Gewöhnliche Anwendungen/);node('source-search').value='Datenträgern';node('source-search').oninput();assert.match(node('sources').innerHTML,/Bereinigung von Datenträgern/);node('source-clear').onclick();node('lang').value='en';node('lang').onchange();assert.equal(document.documentElement.lang,'en');
for(const lang of ['en','tr','de','fr']){node('lang').value=lang;node('lang').onchange();assert.match(node('main').innerHTML,/id="research-question"/);assert.match(node('main').innerHTML,/id="research-horizons"/);for(let i=0;i<3;i++){node('mission-mode-'+i).onclick();assert.match(node('mission-result').innerHTML,new RegExp('data-scenario="'+i+'"'));assert.ok(node('mission-result').innerHTML.includes(mission.locales[lang].outcomes[i][1]));}}node('lang').value='en';node('lang').onchange();
node('lang').value='fr';node('lang').onchange();assert.equal(document.documentElement.lang,'fr');assert.equal((node('main').innerHTML.match(/class="chapter /g)||[]).length,8);assert.match(node('main').innerHTML,/Version interactive bêta/);assert.match(node('case-detail').innerHTML,/Publicité et terminal/);assert.match(node('build-parts-grid').innerHTML,/Carte de développement STM32H743/);assert.match(node('reg-detail').innerHTML,/Domaines électriques indépendants/);assert.match(node('vision-mode-description').textContent,/Les applications ordinaires/);node('source-search').value='assainissement des supports';node('source-search').oninput();assert.match(node('sources').innerHTML,/assainissement des supports/);node('source-clear').onclick();assert.match(build.wiring('fr'),/Voie sortante/);assert.ok(ctx.window.OTPGuide.matching('encombrement',-1,'fr').length);node('lang').value='en';node('lang').onchange();
console.log('Logic smoke tests passed: locale shapes, source records, initial render, language switch, fixed ciphertext, authentication illustration, key budget and progress. Not a browser test.');