#!/usr/bin/env node
// Generate human- and crawler-readable copies from the same public runtime records.
import fs from 'node:fs';
import vm from 'node:vm';
import {referenceShell} from './reference-shell.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const w={};const ctx=vm.createContext({window:w});
vm.runInContext(read('register-data.js'),ctx,{filename:'register-data.js'});
const esc=s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const label="Technical evidence and verification register",url="https://tugrateng.com/otpphone/technical-register/";
const groups=[
{h:"Proposed verification requirements",intro:"All requirements are awaiting verification on a physical prototype. This is a plan, not a test report.",rows:w.OTPRegisterData.requirements.map(x=>({title:x[0]+" · "+x[2],fields:[["Requirement",x[4]],["Verification method",x[6]],["Required evidence",x[8]],["Related design section",x[10]]]}))},
{h:"Candidate hardware and interfaces",intro:"Quantities and interfaces are conceptual; alternatives are not additive. No component is certified for the final device.",rows:w.OTPRegisterData.parts.map(x=>({title:x[2]+" · "+x[1],fields:[["Domain",x[0]],["Per device / pair",x[3]+" / "+x[4]],["Status",x[5]],["Role and caveats",x[7]],["Interface",x[9]],["Before integration",x[10]]],link:x[6]}))},
{h:"Interface allocation",intro:"Functional allocation, not a pin assignment or validated schematic.",rows:w.OTPRegisterData.connections.map(x=>({title:x[0]+" · "+x[1],fields:[["Interface",x[2]],["Design rule",x[3]]]}))},
{h:"Documented endpoint incidents",intro:"These records are selected summaries of published reports, not an exhaustive dataset or proof that otpphone resists the incidents. Consult the original reports; dates of incidents and publication are distinct.",rows:w.OTPRegisterData.cases.map(x=>({title:x[1],fields:[["Institution",x[2]],["Incident / discovery",x[4]],["Publication",x[0]],["Finding",x[7]],["Affected layer",x[9]],["Lesson",x[11]],["Limitation",x[13]]],link:x[15]}))},
{h:"Source library",intro:"Bibliographic and short source descriptions from the interactive edition. Sources are references for evaluation; their inclusion does not constitute endorsement or independent validation of this project.",rows:w.OTPRegisterData.sources.map(x=>({title:x[2],fields:[["Category",x[0]],["Date",x[1]],["Description",x[3]]],link:x[5]}))}
];
const additions=JSON.parse(read('register-additions.json'));
const kdcCopy=lang=>JSON.parse(read('localization/v2/'+lang+'.json')).pair;
const kdcNotice=(lang,root)=>{const k=kdcCopy(lang);return '<p>'+esc(k.trusted)+'</p><p><a href="'+root+'provisioning/'+lang+'/#trusted-key-distribution">'+esc(k.trustedTitle)+'</a></p>'};
for(const item of additions)groups[item.group].rows.push(item.en);
const recordHtml=(x,lang)=>'<article><h3>'+esc(x.title)+'</h3><dl>'+x.fields.map(([k,v])=>'<dt><strong>'+esc(k)+'</strong></dt><dd>'+esc(v)+'</dd>').join('')+'</dl>'+(x.link?'<p><a href="'+esc(x.link)+'">'+(lang==='tr'?'Özgün kaynak':'Original documentation')+' ↗</a></p>':'')+'</article>';

const trNames={"Waveshare 3.5inch Capacitive Touch LCD":"Waveshare 3,5 inç kapasitif dokunmatik LCD","Waveshare WM8960 Audio Board":"Waveshare WM8960 ses kartı","128 GB microSD + socket":"128 GB microSD ve yuva","Guarded controls + wired headset":"Korumalı kontroller ve kablolu kulaklık","1 mm plastic optical fiber":"1 mm plastik optik fiber","Raspberry Pi Zero (non-W)":"Raspberry Pi Zero (W olmayan)","microSD for Linux boot":"Linux önyükleme microSD kartı","Independent protected power assemblies":"Bağımsız korumalı güç birimleri","Nonconductive partition + enclosure":"İletken olmayan bölme ve kasa"};
const domain={red:"RED",black:"BLACK",optical:"Optik",power:"Güç / kasa"},status={lab:"Laboratuvar adayı",target:"Hedef",candidate:"Aday",deferred:"Ertelenmiş"},cat={incident:"Olay",foundation:"Bilimsel temel",standard:"Standart",tool:"Araç"};
const trGroups=[
{h:"Önerilen doğrulama gereksinimleri",intro:"Bütün gereksinimler fiziksel prototipte doğrulanmayı bekliyor. Bu bir test planıdır, test raporu değildir.",rows:w.OTPRegisterData.requirements.map(x=>({title:x[0]+" · "+x[3],fields:[["Gereksinim",x[5]],["Doğrulama yöntemi",x[7]],["Gerekli kanıt",x[9]],["İlgili tasarım bölümü",x[10]]]}))},
{h:"Aday donanım ve arayüzler",intro:"Adetler ve arayüzler kavramsaldır; alternatifler birlikte sayılmaz. Hiçbir bileşen nihai cihaz için onaylanmış değildir.",rows:w.OTPRegisterData.parts.map(x=>({title:(trNames[x[2]]||x[2])+" · "+x[1],fields:[["Alan",domain[x[0]]],["Cihaz / çift başına",x[3].replace(/ sets?$/," takım")+" / "+x[4].replace(/ sets?$/," takım")],["Durum",status[x[5]]],["İşlev ve koşullar",x[8]],["Arayüz",x[9]],["Entegrasyondan önce",x[11]]],link:x[6]}))},
{h:"Arayüz dağılımı",intro:"İşlevsel dağılım; pin ataması veya doğrulanmış devre şeması değildir.",rows:w.OTPRegisterData.connections.map(x=>({title:x[0]+" · "+x[1],fields:[["Arayüz",x[2]],["Tasarım kuralı",x[4]]]}))},
{h:"Belgelenmiş uç nokta olayları",intro:"Seçilmiş yayınların özetleri; eksiksiz bir veri kümesi veya otpphone'un saldırılara dayanıklılığının kanıtı değildir. Olay ve yayın tarihleri farklı olabilir.",rows:w.OTPRegisterData.cases.map(x=>({title:x[1],fields:[["Kurum",x[2]],["Olay / keşif",x[5]],["Yayın tarihi",x[0]],["Bulgu",x[8]],["Etkilenen katman",x[10]],["Çıkarım",x[12]],["Sınırlama",x[14]]],link:x[15]}))},
{h:"Kaynak kütüphanesi",intro:"Etkileşimli araştırmanın bibliyografik kayıtları ve açıklamaları. Kaynak gösterilmesi proje için bağımsız onay anlamına gelmez.",rows:w.OTPRegisterData.sources.map(x=>({title:x[2],fields:[["Kategori",cat[x[0]]],["Tarih",x[1]],["Açıklama",x[4]]],link:x[5]}))}
];
for(const item of additions)trGroups[item.group].rows.push(item.tr);
const cleanTR=s=>String(s).replace(/zekâ/g,"zeka").replace(/Zekâ/g,"Zeka");
for(const g of trGroups)for(const r of g.rows){r.title=cleanTR(r.title);r.fields=r.fields.map(([k,v])=>{if(typeof v!=="string"||!v.trim())throw Error("Missing Turkish field: "+r.title+" / "+k);return [k,cleanTR(v)]});}
if(groups.length!==trGroups.length)throw Error("Register group mismatch");
for(let i=0;i<groups.length;i++){
 const a=groups[i].rows,b=trGroups[i].rows;
 if(a.length!==b.length)throw Error("Bilingual group size mismatch: "+i);
 for(let j=0;j<a.length;j++){
  if(a[j].fields.length!==b[j].fields.length||(a[j].link||"")!==(b[j].link||""))throw Error("Bilingual record mismatch: "+i+"/"+j);
  if(!a[j].title||!b[j].title||a[j].fields.some(([k,v])=>typeof v!=="string"||!v.trim()))throw Error("Empty register field: "+i+"/"+j);
 }
}
const trCount=trGroups.reduce((n,g)=>n+g.rows.length,0);
const trLabel="Teknik kanıt ve doğrulama kayıtları";
const trHTML=`<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>otpphone | ${trLabel}</title><meta name="description" content="otpphone araştırmasının doğrulama gereksinimleri, aday donanımı, arayüzleri, belgelenmiş olayları ve bilimsel kaynakları."><link rel="canonical" href="${url}tr/"><link rel="alternate" hreflang="en" href="${url}"><link rel="stylesheet" href="../../reference.css"></head><body><header><a href="../../?lang=tr">otpphone</a><a href="../" lang="en">English</a></header><main><h1>${trLabel}</h1><p>${trCount} araştırma kaydı. Henüz tamamlanmış bağımsız değerlendirme değildir.</p>${kdcNotice("tr","../../")}<nav aria-label="Kayıt bölümleri">${trGroups.map((g,i)=>`<p><a href="#register-${i}">${esc(g.h)} (${g.rows.length})</a></p>`).join("")}</nav>${trGroups.map((g,i)=>`<section id="register-${i}"><h2>${esc(g.h)}</h2><p>${esc(g.intro)}</p>${g.rows.map(x=>recordHtml(x,"tr")).join("")}</section>`).join("")}</main></body></html>\n`;
const md=`# ${label}\n\nGenerated from the website's public data records. [Web edition](${url}) · [Whitepaper](WHITEPAPER.md).\n\nThe optional trusted key distribution proposal has additional [qualification conditions](REPRODUCIBILITY.md#optional-kdc-extension-qualification); it does not add a validated record or alter the core register counts. See [provisioning research](PROVISIONING.md#optional-trusted-key-distribution).\n\n${groups.map(g=>`## ${g.h}\n\n${g.intro}\n\n${g.rows.map(x=>`### ${x.title}\n\n${x.fields.map(([k,v])=>`- **${k}:** ${v}`).join("\n")}${x.link?`\n- [Original documentation](${x.link})`:""}`).join("\n\n")}`).join("\n\n")}\n`;
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>otpphone | ${label}</title><meta name="description" content="Public verification requirements, candidate hardware, interface allocation, documented endpoint cases and scientific sources for otpphone research."><link rel="canonical" href="${url}"><link rel="alternate" hreflang="tr" href="https://tugrateng.com/otpphone/technical-register/tr/"><link rel="stylesheet" href="../reference.css"></head><body><header><a href="../?lang=en">otpphone</a><a href="../whitepaper/">Whitepaper</a><a href="tr/" lang="tr">Türkçe</a><a href="https://github.com/tugra/otpphone/blob/main/TECHNICAL-REGISTER.md">Markdown ↗</a></header><main><h1>${label}</h1><p>Public data records, not a completed independent evaluation.</p>${kdcNotice("en","../")}<nav aria-label="Register sections">${groups.map((g,i)=>`<p><a href="#register-${i}">${esc(g.h)} (${g.rows.length})</a></p>`).join("")}</nav>${groups.map((g,i)=>`<section id="register-${i}"><h2>${esc(g.h)}</h2><p>${esc(g.intro)}</p>${g.rows.map(x=>`<article><h3>${esc(x.title)}</h3><dl>${x.fields.map(([k,v])=>`<dt><strong>${esc(k)}</strong></dt><dd>${esc(v)}</dd>`).join("")}</dl>${x.link?`<p><a href="${esc(x.link)}">Original documentation ↗</a></p>`:""}</article>`).join("")}</section>`).join("")}</main></body></html>\n`;
for(const [p,s] of [['TECHNICAL-REGISTER.md',md],['technical-register/index.html',referenceShell(html,'../','technical-register','en')],['technical-register/tr/index.html',referenceShell(trHTML,'../../','technical-register','tr')]]){
 if(process.argv.includes('--check')){if(read(p)!==s)throw Error('Stale generated register: '+p+'; run node scripts/generate-register.mjs');}
 else fs.writeFileSync(new URL('../'+p,import.meta.url),s);
}
console.log('Verified/generated '+groups.reduce((n,g)=>n+g.rows.length,0)+' technical records.');
