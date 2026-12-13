import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const read=p=>fs.readFileSync(new URL(p,import.meta.url),'utf8');
const w={};const context=vm.createContext({window:w,Intl});vm.runInContext(read('../otp-model.js'),context);vm.runInContext(read('../narrative.js'),context);new vm.Script(read('../app.js'));
const M=w.OTPLearning,C=w.OTPNarrative;let checks=0;const check=(x,msg)=>{assert.ok(x,msg);checks++};
const codes='en tr de fr es it pt nl pl ru uk sv da no fi cs sk hu ro bg hr sl el et lv lt ga mt is sr bs sq ca ar zh ja ko hi id he fa'.split(' ');
check(M.locales.map(x=>x.code).join(' ')===codes.join(' '),'41 personal-site locale codes');
const tr=M.get('tr').symbols;check(tr.length===30,'Turkish alphabet and space');
check(M.transform('GEL','KÜB',tr,'tr','encrypt').text==='RAM','Turkish worked example');
check(M.matchingKey('RAM','KAL',tr,'tr')==='GAB','alternative plaintext');
for(const l of M.locales){const a=l.symbols;check(a.length>=2&&a.length<=256,l.code);check(new Set(a).size===a.length,l.code);
for(const x of a)for(const y of a){const c=M.transform(x,y,a,l.code,'encrypt',false).text;check(M.transform(c,y,a,l.code,'decrypt',false).text===x,l.code);check(M.matchingKey(c,x,a,l.code,false)===y,l.code)}
const [message,key,alternative]=M.sample(l.code,a);const c=M.transform(message,key,a,l.code,'encrypt').text;check(M.transform(c,key,a,l.code,'decrypt').text===message,l.code+' sample roundtrip');check(M.matchingKey(c,alternative,a,l.code).length>0,l.code+' alternative')}
const custom=M.parse('A😀B ');check(custom.length===4,'graphemes');check(M.transform('😀','B',custom,'en','encrypt',false).text===' ','emoji and space');for(const invalid of ['A','AA','A\nB']){let rejected=false;try{M.parse(invalid)}catch{rejected=true}check(rejected,'invalid custom alphabet')}
for(let i=0;i<16;i++)for(let j=0;j<16;j++){const m=i.toString(2).padStart(4,'0'),k=j.toString(2).padStart(4,'0'),r=M.xor(m,k);check(r.recovered===m,'xor recovery');check(parseInt(r.cipher,2)===(i^j),'xor value')}
for(let x=0;x<17;x++)for(let t=0;t<17;t++)for(let y=0;y<17;y++)if(x!==y)for(let g=0;g<17;g++){const r=M.auth(x,t,y,g);check(r.matching===1&&r.possible===17,'affine MAC one-observation model')}
const shape=x=>Array.isArray(x)?x.map(shape):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,shape(x[k])])):typeof x;
check(JSON.stringify(shape(C.en))===JSON.stringify(shape(C.tr)),'bilingual shape');
for(const l of ['en','tr'])check(C[l].chapters.map(x=>x.id).join(',')==='why,endpoint,math,authentication,device,keys,call,research','narrative order');
vm.runInContext(read('../lifecycle.js'),context);
const L=w.OTPLifecycle,counts=new Map();let rejectedDice=0;
for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const r=L.dice(a,b);if(r.accepted){counts.set(r.bits,(counts.get(r.bits)||0)+1);check(r.bits.length===5,'five bits')}else{rejectedDice++;check(r.bits===null,'discard')}}
check(counts.size===32&&[...counts.values()].every(n=>n===1)&&rejectedDice===4,'uniform accepted outputs');
for(const gb of [32,64,128,256,512])for(const rate of [8,16,24,32,64])for(const frame of [10,20,40])for(const tag of [0,64,128]){const b=L.budget(gb,rate,frame,tag);check(b.secretBps===b.payloadBps+b.authBps,'budget sum');check(Math.abs(b.hours*b.bytesHour-gb*1e9)<0.001,'budget capacity');check(b.bytesHour===b.secretBps*450,'budget units')}
check(L.budget(128,16,20,128).bytesHour===20160000,'known budget');
for(const mode of ['normal','tamper','replay']){const j=L.journey(mode);check(j.verdict===({normal:'accepted',tamper:'auth',replay:'replay'}[mode]),mode);check(j.output===(mode==='normal'?10:null),'release');check(j.sent.tag===L.tag(j.sent.seq,j.sent.cipher,7,11),'tag')}
for(let seq=0;seq<16;seq++)for(let c=0;c<16;c++){const tag=L.tag(seq,c,7,11);check(L.verify({seq,cipher:c,tag},7,11,-1)==='accepted','valid');check(L.verify({seq,cipher:c,tag},7,11,seq)==='replay','duplicate');for(let d=0;d<16;d++)if(d!==c)check(L.verify({seq,cipher:d,tag},7,11,-1)==='auth','changed ciphertext');for(let s=0;s<16;s++)if(s!==seq)check(L.verify({seq:s,cipher:c,tag},7,11,-1)==='auth','changed counter')}
check(L.verify({seq:16,cipher:0,tag:0},7,11,-1)==='format','format limit');
check(M.normalize('straße','de')==='STRAẞE','German case fold');
check(M.transform('ß','A',M.get('de').symbols,'de','encrypt').text==='ẞ','German lowercase input');
vm.runInContext(read('../media-model.js'),context);
const P=w.OTPMedia,defaults={mode:'voice',gb:128,peers:1,reserve:0,audio:16,video:1000,minutes:60,mb:5,textBytes:500,count:1,frame:20,tag:128,chunk:4096};
check(P.plan(defaults).totalUsed===20160000,'voice budget continuity');
check(Math.abs(P.plan(defaults).hours-6349.206349206349)<0.00001,'voice hours');
const file=P.plan({...defaults,mode:'file',mb:5});check(file.payload===5000000&&file.frames===1221&&file.authentication===19536&&file.reverse===0,'file example');
for(const gb of [32,128,512,1024])for(const peers of [1,2,15,30,100])for(const reserve of [0,10,20,90])for(const mode of P.modes)for(const count of [1,5,1000000]){const r=P.plan({...defaults,gb,peers,reserve,mode,count});check(r.allocated<=r.usable&&r.usable<=r.total,'allocation');check(r.pair===2*r.direction&&r.allocated===peers*r.pair,'separation');check(r.totalUsed===r.used+r.reverse&&r.used===r.one*count,'accounting');check(r.fits===(r.used<=r.direction)&&r.maxUnits===Math.floor(r.direction/r.one),'capacity');check(r.remaining>=0&&r.remaining<=r.direction,'remaining');check(r.meshPairs===peers*(peers+1)/2,'mesh')}
const provision=P.provisioning(8e9,10,1);check(provision.copySeconds===6400&&provision.generationSeconds===64000,'transfer');check(P.power(15,15,1.5,2.5,90,10).hours===4.86,'power');
for(const mode of P.modes)for(const direction of ['out','in','both'])for(const count of [0,1,7,100]){const item={mode,direction,count},r=P.mixed(defaults,[item]),single=count?P.plan({...defaults,...item}).used:0,live=mode==='voice'||mode==='video';check(r.outgoing===(live||direction!=='in'?single:0),'mixed outgoing');check(r.incoming===(live||direction!=='out'?single:0),'mixed incoming');check(r.fits===(r.outgoing<=r.direction&&r.incoming<=r.direction),'mixed capacity');check(r.totalUsed===r.outgoing+r.incoming,'mixed sum')}
const mixed=P.mixed(defaults,[{mode:'voice',minutes:60,count:2,direction:'both'},{mode:'file',mb:5,count:3,direction:'out'},{mode:'text',textBytes:500,count:10,direction:'in'}]);check(mixed.outgoing===35218608&&mixed.incoming===20165160,'mixed known vector');
check(Math.abs(P.charge(15,15,5,5,85).parallelHours-15/4.25)<1e-9,'parallel charge');
assert.throws(()=>P.plan({...defaults,mode:'video',video:100000,minutes:1440,count:1000000}));checks++;
check(C.tr.library.cards.length===C.en.library.cards.length,'research paths');
check(C.tr.library.cards[0][2]==='whitepaper/tr/'&&C.tr.library.cards[3][2]==='technical-register/tr/','Turkish deep links');
check((read('../technical-register/tr/index.html').match(/<article>/g)||[]).length===176,'Turkish register count');
check((read('../whitepaper/tr/index.html').match(/<section id="section-/g)||[]).length===12,'Turkish whitepaper sections');
new vm.Script(read('../shared-ui.js'));
vm.runInContext(read('../shared-ui.js'),context);
const S=w.OTPShared;
check(S.route('whitepaper','tr')==='whitepaper/tr/','Turkish paper route');
check(S.route('technical-register','tr')==='technical-register/tr/','Turkish register route');
check(S.route('research','ja')==='research/en/','explicit fallback route');
check(S.footer('../../','tr').includes('../../whitepaper/tr/'),'footer preserves language');
for(const path of ['index.html','whitepaper/index.html','whitepaper/tr/index.html','technical-register/index.html','technical-register/tr/index.html',...['en','tr'].flatMap(l=>['research/'+l+'/index.html','provisioning/'+l+'/index.html'])]){const h=read('../'+path);check(h.includes('class="site-chrome"')&&h.includes('class="site-footer"')&&h.includes('shared-ui.js')&&h.includes('shared.css'),'common shell '+path);}
for(let c=0;c<16;c++){const rows=M.proof(c);check(rows.length===16,'proof length');check(new Set(rows.map(x=>x.key)).size===16,'proof key bijection');for(const row of rows)check((row.message^row.key)===c,'proof ciphertext invariant')}
for(const reuse of [false,true]){const z=M.maskLesson(reuse);check(z.candidates.length===(reuse?1:17),'mask candidates');check(z.candidates.some(o=>o.key===z.a),'actual key retained');for(const o of z.candidates)for(let i=0;i<2;i++)check((o.key*z.x[i]+o.masks[i])%17===z.tags[i],'mask consistency')}
check(C.tr.learning.maskModes.length===C.en.learning.maskModes.length,'bilingual learning');
for(const mode of ['normal','interrupt','rollback'])for(let step=0;step<4;step++)for(let d=0;d<2;d++){const z=L.reserveLesson(mode,step,d);check(z.pools[d].length===12&&z.pools[1-d].every(s=>s==='available'),'separate directions');check(z.anchor===(step?3:0),'durable anchor');check(z.stopped===(mode==='rollback'&&step>=2),'rollback stop');check(z.remaining===(z.stopped?0:step?9:12),'available capacity');check(z.pools[d].slice(0,3).every(s=>s===(step===0?'available':step===1?'reserved':mode==='normal'?'consumed':'retired')),'retirement');check(z.pools[d].slice(3).every(s=>s==='available'),'untouched range');check(z.marker===(z.stopped||step===0?0:3),'record marker')}
for(const l of ['tr','en']){check(C[l].library.cards.length===4,'four research destinations');check(!S.footer('',l).includes('research-explorer.html'),'no legacy footer link')}
vm.runInContext(read('../touch-device.js'),context);const T=w.OTPTouchDevice;for(let i=0;i<=100;i++){const z=T.scene(i/100);check(Object.values(z).every(Number.isFinite)&&z.rear>=.12&&z.rear<=1,'touch scene')}
for(const total of [0,1,8,9,120])for(const n of [-1,0,1,100]){const q=S.pageWindow(total,n);check(q.start>=0&&q.end<=total&&q.end-q.start<=8&&q.page<q.pages,'register pagination')}
for(const l of ['tr','en']){check(C[l].visual.interfaces.labels.length===6,'physical interfaces');check(C[l].pairing.visual.labels.length===5,'pairing scene labels');check(T.interfaces().includes('BLACK')&&T.interfaces().includes('RED'),'separate physical domains');check(T.pairingArt(C[l].pairing.visual).includes('pairing-pulse'),'pairing path');}
for(const gb of [1,16,128,512,2048])for(const rate of [1,10,100,1000])for(const write of [10,50,200])for(const link of [1,100,1000]){const z=L.generationPlan(gb,rate,write,link);check(z.generationSeconds===gb*8000/rate&&z.writeSeconds===gb*1000/write&&z.copySeconds===gb*8000/link,'generation arithmetic');check(z.totalSeconds===z.prepareSeconds+z.copySeconds,'sequential budget')}
for(const l of ['tr','en'])check(C[l].generation.stages.length===4&&T.art('hero',C[l].visual.touch).includes('TRNG'),'generation architecture');
for(let s=0;s<4;s++){for(const e of ['start','source-fault','storage-fault','reset'])check(L.generationTransition(s,e)===(e==='reset'?0:s!==0?s:({start:1,'source-fault':2,'storage-fault':3})[e]),'generation state transition');check(L.generationStages(s).length===4,'four stages');}check(L.generationStages(2).slice(2).every(x=>x==='idle'),'source failure blocks extraction');check(L.generationStages(3)[3]==='blocked','storage failure blocks approval');
for(let i=0;i<3;i++)for(let a=0;a<4;a++){const initial=P.dailyInitial(),before=JSON.stringify(initial),z=P.dailySpend(initial,i,a),cost=P.dailyCost(a);check(JSON.stringify(initial)===before,'immutable contact ledger');check(z.fits===(initial[i].out>=cost.out&&initial[i].in>=cost.in),'reserve fit');for(let j=0;j<3;j++)check(z.pools[j].out===initial[j].out-(i===j&&z.fits?cost.out:0)&&z.pools[j].in===initial[j].in-(i===j&&z.fits?cost.in:0),'isolated directional debit');}
check(P.dailyCost(0).out===516&&P.dailyCost(0).in===0,'text cost');check(P.dailyCost(1).out===1680000&&P.dailyCost(1).in===1680000,'voice cost');check(P.dailyCost(2).in===0&&P.dailyCost(3).out===0&&P.dailyCost(2).out===P.dailyCost(3).in,'file direction');check(!P.dailySpend(P.dailyInitial(),2,0).fits,'no borrowing');
for(const l of ['tr','en']){check(S.referenceOverview('whitepaper',l).includes('paper-equation'),'paper equation');check((S.referenceOverview('research',l).match(/class="threat-title"/g)||[]).length===5,'threat matrix');check((S.referenceOverview('provisioning',l).match(/<li>/g)||[]).length===4,'provision steps');}
for(const l of ['tr','en']){const a=M.get(l).symbols;for(let n=0;n<=64;n++){const z=M.resizeExample('ABC',n,a,l,true,2);check(M.split(z).length===n&&M.split(z).every(s=>a.includes(s)),'resize example');}check(Object.keys(C[l].media.help).length===28,'field explanations');}
for(const mode of P.modes){const active=new Set(['gb','peers','reserve','tag','count',...(mode==='voice'||mode==='video'?['frame','audio','minutes']:['chunk']),...(mode==='video'?['video']:[]),...(mode==='recording'?['audio','minutes']:[]),...(mode==='text'?['textBytes']:[]),...(['photo','videoFile','file'].includes(mode)?['mb']:[])]);const base=P.plan({...defaults,mode});for(const key of Object.keys(defaults).filter(k=>k!=='mode')){const input={...defaults,mode,[key]:NaN};if(active.has(key)){assert.throws(()=>P.plan(input));checks++}else check(P.plan(input).totalUsed===base.totalUsed,'irrelevant field ignored '+mode+' '+key)}}

const gateRecords=[...read('../REPRODUCIBILITY.md').matchAll(/^\| (G[1-6]):[^|]+\| ([^|]+) \|/gm)].map(m=>[m[1],m[2].trim()]);
check(gateRecords.length===6,'verification plan source gates');
for(const l of ['en','tr']){
 const h=read('../research/'+l+'/index.html'),section=h.match(/<section id="verification-plan">([\s\S]*?)<\/section>/)?.[1]||'';
 const rows=[...section.matchAll(/<li data-gate="(G[1-6])">[\s\S]*?<p class="verification-records">([^<]+)<\/p><dl><dt>[^<]+<\/dt><dd>([^<]+)<\/dd><dt>[^<]+<\/dt><dd>([^<]+)<\/dd><\/dl><\/li>/g)];
 check(rows.length===6,'six readable verification gates '+l);
 check(JSON.stringify(rows.map(m=>[m[1],m[2]]))===JSON.stringify(gateRecords),'verification gate IDs and records '+l);
 check(rows.every(m=>m[3].trim()&&m[4].trim()),'evidence and rejection criteria '+l);
 check(section.includes('REPRODUCIBILITY.md')&&section.includes('technical-register/'),'verification references '+l);
}
const readFields=read('../app.js').match(/function readBudgetFields\(\)\{[^\n]+\}/)?.[0];
check(Boolean(readFields),'budget state reader exists');
const fake={mode:'voice',audio:16,gb:128},inputs={'media-audio':{valueAsNumber:NaN},'media-gb':{valueAsNumber:64}};
const sync=new Function('budgetState','$',readFields+';return readBudgetFields;')(fake,id=>inputs[id]);
sync();check(Number.isNaN(fake.audio)&&fake.gb===64&&fake.mode==='voice','read blank and changed numeric fields');
fake.mode='text';sync();check(Number.isNaN(fake.audio)&&fake.mode==='text','preserve hidden blank on mode change');
inputs['media-audio'].valueAsNumber=16;sync();check(fake.audio===16,'recover after valid edit');


for(const l of ['en','tr']){
 for(const path of [l==='en'?'whitepaper/index.html':'whitepaper/tr/index.html','provisioning/'+l+'/index.html']){
  const h=read('../'+path),target=(path==='whitepaper/index.html'?'../':'../../')+'research/'+l+'/#verification-plan';
  check(h.includes('href="'+target+'"'),'reference verification link '+path);
  if(path.startsWith('provisioning'))check(!h.includes('<section id="verification-evidence">')&&(h.match(/<h2(?:\s[^>]*)?>/g)||[]).length===7&&h.includes('<h2 id="trusted-key-distribution">'),'provisioning headings and optional KDC preserved '+l);
  else check(h.indexOf('id="verification-evidence"')<h.indexOf('</article>'),'whitepaper verification section in article '+l);
 }
}
const readme=read('../README.md'),readmeArt=read('../assets/readme-device.svg');
check(readme.includes('assets/readme-device.svg'),'repository illustration');
for(const theme of ['dark','light']){
 const path='assets/brand/otpphone-lockup-'+theme+'.svg', art=read('../'+path);
 check(readme.includes(path)&&/^<svg\b/.test(art)&&art.includes('viewBox=')&&art.includes('<path')&&art.includes('aria-label="otpphone"'),'repository brand lockup '+theme);
}
check((readmeArt.match(/<g transform="translate\(-?\d+ 0\)">/g)||[]).length===4&&readmeArt.includes('TRNG'),'four exploded layers');


{
const registerDataWindow={};new Function('window',read('../register-data.js'))(registerDataWindow);
const rr=registerDataWindow.OTPRegisterData,counts=[rr.requirements.length,rr.parts.length,rr.connections.length,rr.cases.length,rr.sources.length];
for(const x of JSON.parse(read('../register-additions.json')))counts[x.group]++;
check(JSON.stringify(counts)===JSON.stringify([13,17,10,19,117]),'current technical record counts');
const totalRecords=counts.reduce((a,b)=>a+b,0);
check(totalRecords===176,'technical record total');
for(const l of ['en','tr']){
 const page=read('../whitepaper/'+(l==='tr'?'tr/':'')+'index.html'),sec5=page.match(/<section id="section-5">([\s\S]*?)<\/section>/)?.[1]||'',sec6=page.match(/<section id="section-6">([\s\S]*?)<\/section>/)?.[1]||'';
 check(sec5.includes(l==='en'?'RED-local physical entropy generation':'RED içinde üretilen materyal'),'primary offline generation model '+l);
 check(/^<h2>6\./.test(sec6),'engineering budget starts with correct heading '+l);
 check(sec6.includes(l==='en'?'one fresh 16-byte secret authentication mask':'16 baytlık yeni bir gizli doğrulama maskesi'),'budget assumptions '+l);
 check(page.includes('HW-01–05')&&page.includes('ENT-01')&&page.includes('PAIR-01'),'whitepaper verification scope '+l);
}
check(read('../WHITEPAPER.md').includes('All 13 verification requirements')&&read('../WHITEPAPER.md').includes('REPRODUCIBILITY.md'),'Markdown verification scope');
check(read('../llms.txt').includes('176 records: 13 proposed requirements, 17 hardware records, 10 interfaces, 19 documented cases and 117 source descriptions.'),'machine-readable record counts');
check(read('../narrative.js').includes('176 kayıtlı teknik araştırma dizini')&&read('../narrative.js').includes('Technical research register: 176 records'),'narrative record counts');

}


{
 const renderTerms=read('../app.js').match(/function prose\(p,x\)\{[^\n]+\}/)?.[0];
 const format=new Function('esc',renderTerms+';return prose;')(s=>String(s).replaceAll('<','&lt;'));
 for(const l of ['en','tr']){
  const x=C[l],used=x.chapters.slice(0,3).flatMap(c=>c.paragraphs.flatMap(p=>[...p.matchAll(/\[\[([a-z0-9-]+)\]\]/g)].map(m=>m[1])));
  check(Object.keys(x.glossary).length===12&&new Set(used).size===12,'glossary coverage '+l);
  check(used.every(k=>x.glossary[k].every(Boolean)),'glossary definitions '+l);
  check(format('A [[zero-click]] [[e2ee]] B',x).includes('data-term="e2ee"'),'inline term control '+l);
  check(x.contextSources.items.length===22,'context source count '+l);
  const html=read('../research/'+l+'/index.html');
  check(x.contextSources.items.every(([,u])=>html.includes(u)),'static source parity '+l);
 }
 check(!read('../app.js').includes('class="story-graphic"'),'retired metadata chart');
}


{
 const rw={};new Function('window',read('../register-data.js'))(rw);
 const allLinks=new Set([...rw.OTPRegisterData.sources.map(x=>x[5]),...JSON.parse(read('../register-additions.json')).filter(x=>x.group===4).map(x=>x.en.link)]);
 check(C.en.contextSources.items.every(([,u])=>allLinks.has(u)),'all contextual sources indexed');
 check(C.en.contextSources.items.map(x=>x[1]).join('\n')===C.tr.contextSources.items.map(x=>x[1]).join('\n'),'context source URL parity');
}


{
 const rw={};new Function('window',read('../register-data.js'))(rw);
 const urls=new Set([...rw.OTPRegisterData.sources.map(x=>x[5]),...JSON.parse(read('../register-additions.json')).filter(x=>x.group===4).map(x=>x.en.link)]);
 const lists=['en','tr'].map(l=>[...read('../research/'+l+'/index.html').matchAll(/<article class="protocol-row"><h4><a href="([^"]+)">([^<]+)<\/a><\/h4>/g)].map(m=>[m[1].replaceAll('&amp;','&'),m[2]]));
 check(lists.every(x=>x.length===13),'thirteen comparison entries');
 check(JSON.stringify(lists[0])===JSON.stringify(lists[1]),'comparison bilingual link parity');
 check(lists[0].every(([u])=>urls.has(u)),'comparison sources indexed');
}


{
 for(const l of ['en','tr']){
  const copy=C[l].chapters.flatMap(c=>c.paragraphs).join(' ');
  check(!/not universal compromise|not evidence that current banking|not universal intelligence|herkesin ele geçirildiğinin değil|bankacılık şifrelemesinin kırıldığının kanıtı değil|genel zekayı değil|gizli çözümün kanıtı değil/.test(copy),'editorial contrast regression '+l);
  check(C[l].glossary.airgap[1].includes('RED')&&C[l].glossary.airgap[1].includes(l==='tr'?'optik':'optical'),'physical boundary explanation '+l);
  check(C[l].chapters[1].paragraphs.join(' ').includes('Wegman–Carter'),'authentication at optical boundary '+l);
 }
}

{
 const ids=['G1-A','G2-A','G3-A','G4-A','G5-A','G6-A'];
 const pages=['en','tr'].map(l=>read('../research/'+l+'/index.html'));
 for(const page of pages){
   const actual=[...page.matchAll(/data-scenario="([^"]+)"/g)].map(m=>m[1]);
   check(JSON.stringify(actual)===JSON.stringify(ids),'qualification scenarios and order');
   check(page.includes('https://csrc.nist.gov/pubs/sp/800/193/final'),'firmware resilience reference');
 }
 const plan=read('../REPRODUCIBILITY.md');
 check(ids.every(id=>plan.includes('| '+id+':')),'qualification plan crosswalk');
 // Abstract counterexample: a complete snapshot restore hides a prior reservation.
 // This is not a persistent-storage implementation or hardware test.
 const initial=Object.freeze({cursor:0});
 const reserve=(s,n)=>({cursor:s.cursor+n});
 const after=reserve(initial,8),restored={...initial};
 check(after.cursor===8&&restored.cursor===initial.cursor,'snapshot restore indistinguishable to local cursor');
 check(reserve(restored,8).cursor===after.cursor,'local cursor alone permits duplicate range');
}

{
 const distance=(k,m)=>0.5*2**((m-k)/2);
 check(distance(1024,896)===2**-65,'128-bit entropy loss example');
 check(1000000*distance(1024,896)<2**-45,'composed illustrative distance');
 for(const l of ['en','tr']){
  const page=read('../whitepaper/'+(l==='tr'?'tr/':'')+'index.html');
  check(page.includes('id="entropy-distance"')&&page.includes('2⁻⁶⁵')&&page.includes('2⁻⁴⁵'),'secrecy budget '+l);
 }
 const body=read('../app.js').match(/dialog\.addEventListener\('close',\(\)=>\{([^\n]+)\}\);/)?.[1];
 check(Boolean(body),'dialog close handler');
 const make=new Function('dialog','document','opener','return ()=>{'+body+'}');
 let focused=0;const target={isConnected:true,focus:()=>focused++},dialog={open:false,contains:()=>false},document={body:{},activeElement:{}};
 make(dialog,document,target)();check(focused===0,'close does not steal subsequent focus');
 document.activeElement=document.body;make(dialog,document,target)();check(focused===1,'close restores lost focus');
 dialog.open=true;make(dialog,document,target)();check(focused===1,'stale close does not restore while reopened');
}

{
 // Exhaust every nonzero coefficient vector of degrees 1..3 over F_17,
 // and every additive tag difference. Prime-field teaching check only.
 const p=17,mod=n=>((n%p)+p)%p;
 let cases=0,maxRoots=0;
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++){
  if(a===0&&b===0&&c===0)continue;
  const counts=Array(p).fill(0),degree=c?3:b?2:1;
  for(let x=0;x<p;x++)counts[mod(a*x+b*x*x+c*x*x*x)]++;
  for(const roots of counts){check(roots<=degree,'polynomial difference root bound');cases++;maxRoots=Math.max(maxRoots,roots);}
 }
 check(cases===83504&&maxRoots===3,'complete small-field enumeration');
 check(16*1e9*2**-128<2**-94,'illustrative cumulative forgery bound');
 const bytes=2*50*(40+32)*3600;
 check(bytes===25920000&&Math.abs(115.2e9/bytes-4444.444444444444)<1e-8,'independent authentication storage budget');
 for(const l of ['en','tr']){
  const page=read('../whitepaper/'+(l==='tr'?'tr/':'')+'index.html');
  check(page.includes('id="authentication-budget"')&&page.includes('GF(2^t)')&&page.includes('2^(-94)'),'authentication budget '+l);
 }
}

{
 for(const l of ['en','tr']){
  const n=C[l];
  check(n.daily.names.join(',')==='Bob,Carol,Dave','consistent legitimate peers '+l);
  check(n.journey.steps[0]==='Alice · RED'&&n.journey.steps[4]==='Bob · RED','named frame journey '+l);
  check(n.reserveLesson.directions.join(',')==='Alice → Bob,Bob → Alice','named direction labels '+l);
  check(n.chapters[1].paragraphs[0].includes('Eve')&&n.chapters[1].paragraphs[0].includes('Mallory'),'passive/active names '+l);
  check(n.journey.tamper.includes('Mallory')&&n.journey.replay.includes('Mallory'),'active adversary roles '+l);
  const html=read('../whitepaper/'+(l==='tr'?'tr/':'')+'index.html');
  check(html.includes('id="communication-roles"')&&html.includes('id="key-recycling"'),'named roles and recycling research '+l);
 }
 check(!/\b(?:Alex|Emma|James)\b/.test(read('../narrative.js')),'retired arbitrary sample names');
}

{
 const additions=JSON.parse(read('../register-additions.json'));
 const links=['https://doi.org/10.1109/TIT.2014.2317312','https://doi.org/10.1109/TIT.2011.2158473','https://doi.org/10.1109/PROC.1975.9939'];
 for(const link of links){
   const hits=additions.filter(x=>x.en.link===link);
   check(hits.length===1&&hits[0].tr.link===link,'bilingual academic source unique '+link);
   check(read('../technical-register/index.html').includes(link)&&read('../technical-register/tr/index.html').includes(link),'static academic source parity '+link);
 }
 for(const l of ['en','tr']){
  const n=C[l],h=read('../whitepaper/'+(l==='tr'?'tr/':'')+'index.html');
  check(h.includes('id="quantum-side-information"')&&h.includes('id="design-principles"'),'research foundations '+l);
  check(n.media.outgoing.startsWith('Alice → Bob')&&n.media.incoming.startsWith('Bob → Alice'),'mixed media named directions '+l);
 }
}

{
 const links=["https://www.schneier.com/blog/archives/2013/09/the_nsa_is_brea.html","https://blog.invisiblethings.org/2012/09/03/introducing-qubes-10.html","https://blog.cryptographyengineering.com/2026/02/02/whatsapp-encryption-a-lawsuit-and-a-lot-of-noise/"];
 const additions=JSON.parse(read('../register-additions.json'));
 for(const link of links){
  const hits=additions.filter(x=>x.en.link===link);
  check(hits.length===1&&hits[0].tr.link===link,'unique indexed expert source');
  for(const l of ['en','tr']){
   check(read('../research/'+l+'/index.html').includes(link),'expert research source '+l);
   check(read('../technical-register/'+(l==='tr'?'tr/':'')+'index.html').includes(link),'expert register source '+l);
  }
 }
 for(const l of ['en','tr']){
  const h=read('../research/'+l+'/index.html');
  check(h.includes('id="expert-perspectives"')&&h.includes('Alice')&&h.includes('Mallory'),'expert section and roles '+l);
 }
}

{
 const links=["https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026","https://www.gov.uk/government/publications/ai-safety-summit-2023-the-bletchley-declaration/the-bletchley-declaration-by-countries-attending-the-ai-safety-summit-1-2-november-2023","https://safe.ai/work/statement-on-ai-extinction-risk"];
 const additions=JSON.parse(read('../register-additions.json'));
 for(const link of links){
  const hits=additions.filter(x=>x.en.link===link);
  check(hits.length===1&&hits[0].tr.link===link,'unique indexed governance source');
  check(read('../RESEARCH-DIRECTION.md').includes(link),'governance Markdown source');
  for(const l of ['en','tr']){
   check(read('../research/'+l+'/index.html').includes(link),'governance research source '+l);
   check(read('../technical-register/'+(l==='tr'?'tr/':'')+'index.html').includes(link),'governance register source '+l);
  }
 }
 for(const l of ['en','tr']){
  const h=read('../research/'+l+'/index.html');
  check(h.includes('id="ai-governance"'),'governance section '+l);
 }
 check(Math.ceil(176/8)===22,'register page count');
}

{
 for(const l of ['en','tr']){
  const n=C[l],call=n.chapters.find(c=>c.id==='call').paragraphs.join(' '),keys=n.chapters.find(c=>c.id==='keys').paragraphs.join(' '),device=n.chapters.find(c=>c.id==='device').paragraphs.join(' ');
  check(call.includes('Alice')&&call.includes('Bob')&&!/\bA (and|ve) B\b/.test(call),'call roles '+l);
  check(keys.includes('Alice')&&keys.includes('Bob'),'pairing roles '+l);
  check(device.includes('RED')&&device.includes('BLACK'),'device ownership '+l);
  check(n.glossary.pnp[1].includes('P = NP')&&n.glossary.pnp[1].includes('P ≠ NP'),'complexity distinction '+l);
  check(n.chapters[0].paragraphs.join(' ').includes('International AI Safety Report 2026'),'main narrative synthesis '+l);
  const page=read('../research/'+l+'/index.html');
  check(page.includes('P = NP')&&page.includes('P ≠ NP'),'static complexity glossary '+l);
  check(page.includes(l==='tr'?'Araştırma durumu: 3 Aralık 2026':'Research status: 3 December 2026'),'research revision date '+l);
  check(read('../whitepaper/'+(l==='tr'?'tr/':'')+'index.html').includes(l==='tr'?'v0.1 · 3 Aralık 2026':'v0.1 · 3 December 2026'),'whitepaper revision date '+l);
 }
 check(read('../README.md').includes('independent per-frame authentication candidate'),'README research status alignment');
}

{
 const de=JSON.parse(read('../localization/de.json'));
 for(const [l,x] of Object.entries({en:C.en,tr:C.tr,de})){
  check(x.hero&&x.lead&&x.visual.rotation&&x.concept,'intro and rotation '+l);
  check(x.visual.layers.length===4,'layer parity '+l);
 }
 for(const a of [-180,-90,0,32,90,180])for(const p of [0,1]){const q=T.projection(a,p);check(q.planes.length===4&&q.planes.every(v=>v.transform.every(Number.isFinite)),'3D projection finite');}
 check(T.projection(0,0).planes[0].kind==='black'&&T.projection(180,0).planes[0].kind==='face','projection depth ordering');
 check(!read('../app.js').includes('id="assembly-side"'),'no duplicate assembly side control');
}

console.log(checks+' mathematical/structural checks passed. Not a browser, entropy or hardware security test.');

// Teaching MAC comparison must remain explicit in every staged narrative.
for(const code of codes){const file=new URL('../localization/'+code+'.json',import.meta.url);const n=C[code]||(fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):null);if(!n?.learning)continue;const a=n.learning;check(a.authScale.includes('1/2¹²⁸')&&a.authScale.includes('10⁻³⁹')&&a.maskConclusion[0].includes('1/17'),'MAC scale '+code);check(a.authToy&&a.authIdeal&&a.authCaveat,'MAC teaching context '+code);}
check(2n**128n===340282366920938463463374607431768211456n,'128-bit tag space');
check(Math.abs(2**-128/2.938735877055719e-39-1)<1e-12,'ideal single guess probability');
check(1e12*13.8e9*365.25*86400*2**-128<1.29e-9,'illustrative many-guess union bound');
