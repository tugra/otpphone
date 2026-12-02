#!/usr/bin/env node
// Generate human- and crawler-readable copies from the same public runtime records.
import fs from 'node:fs';
import vm from 'node:vm';
import {referenceShell} from './reference-shell.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const w={};const ctx=vm.createContext({window:w});
for(const p of ['content.js','atlas.js','guide.js','build.js'])vm.runInContext(read(p),ctx,{filename:p});
const esc=s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const label="Technical evidence and verification register",url="https://tugrateng.com/otpphone/technical-register/";
const groups=[
{h:"Proposed verification requirements",intro:"All requirements are awaiting verification on a physical prototype. This is a plan, not a test report.",rows:w.OTPGuide.records.map(x=>({title:x[0]+" · "+x[2],fields:[["Requirement",x[4]],["Verification method",x[6]],["Required evidence",x[8]],["Related design section",x[10]]]}))},
{h:"Candidate hardware and interfaces",intro:"Quantities and interfaces are conceptual; alternatives are not additive. No component is certified for the final device.",rows:w.OTPBuild.parts.map(x=>({title:x[2]+" · "+x[1],fields:[["Domain",x[0]],["Per device / pair",x[3]+" / "+x[4]],["Status",x[5]],["Role and caveats",x[7]],["Interface",x[9]],["Before integration",x[10]]],link:x[6]}))},
{h:"Interface allocation",intro:"Functional allocation, not a pin assignment or validated schematic.",rows:w.OTPBuild.connections.map(x=>({title:x[0]+" · "+x[1],fields:[["Interface",x[2]],["Design rule",x[3]]]}))},
{h:"Documented endpoint incidents",intro:"These records are selected summaries of published reports, not an exhaustive dataset or proof that otpphone resists the incidents. Consult the original reports; dates of incidents and publication are distinct.",rows:w.OTPAtlas.cases.map(x=>({title:x[1],fields:[["Institution",x[2]],["Incident / discovery",x[4]],["Publication",x[0]],["Finding",x[7]],["Affected layer",x[9]],["Lesson",x[11]],["Limitation",x[13]]],link:x[15]}))},
{h:"Source library",intro:"Bibliographic and short source descriptions from the interactive edition. Sources are references for evaluation; their inclusion does not constitute endorsement or independent validation of this project.",rows:w.SOURCES.map(x=>({title:x[2],fields:[["Category",x[0]],["Date",x[1]],["Description",x[3]]],link:x[5]}))}
];
const additions=JSON.parse(read('register-additions.json'));
for(const item of additions)groups[item.group].rows.push(item.en);
const recordHtml=(x,lang)=>'<article><h3>'+esc(x.title)+'</h3><dl>'+x.fields.map(([k,v])=>'<dt><strong>'+esc(k)+'</strong></dt><dd>'+esc(v)+'</dd>').join('')+'</dl>'+(x.link?'<p><a href="'+esc(x.link)+'">'+(lang==='tr'?'Özgün kaynak':'Original documentation')+' ↗</a></p>':'')+'</article>';
if(process.argv.includes('--check')){
 const tr=read('technical-register/tr/index.html');
 for(const item of additions)if(!tr.includes(recordHtml(item.tr,'tr')))throw Error('Stale Turkish supplemental record: '+item.tr.title);
 if((tr.match(/<article>/g)||[]).length!==groups.reduce((n,g)=>n+g.rows.length,0))throw Error('Turkish register count mismatch');
}
const md=`# ${label}\n\nGenerated from the website's public data records. [Web edition](${url}) · [Whitepaper](WHITEPAPER.md).\n\n${groups.map(g=>`## ${g.h}\n\n${g.intro}\n\n${g.rows.map(x=>`### ${x.title}\n\n${x.fields.map(([k,v])=>`- **${k}:** ${v}`).join("\n")}${x.link?`\n- [Original documentation](${x.link})`:""}`).join("\n\n")}`).join("\n\n")}\n`;
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>otpphone | ${label}</title><meta name="description" content="Public verification requirements, candidate hardware, interface allocation, documented endpoint cases and scientific sources for otpphone research."><link rel="canonical" href="${url}"><link rel="alternate" hreflang="tr" href="https://tugrateng.com/otpphone/technical-register/tr/"><link rel="stylesheet" href="../reference.css"></head><body><header><a href="../?lang=en">otpphone</a><a href="../whitepaper/">Whitepaper</a><a href="tr/" lang="tr">Türkçe</a><a href="https://github.com/tugra/otpphone/blob/main/TECHNICAL-REGISTER.md">Markdown ↗</a></header><main><h1>${label}</h1><p>Public data records, not a completed independent evaluation.</p><nav aria-label="Register sections">${groups.map((g,i)=>`<p><a href="#register-${i}">${esc(g.h)} (${g.rows.length})</a></p>`).join("")}</nav>${groups.map((g,i)=>`<section id="register-${i}"><h2>${esc(g.h)}</h2><p>${esc(g.intro)}</p>${g.rows.map(x=>`<article><h3>${esc(x.title)}</h3><dl>${x.fields.map(([k,v])=>`<dt><strong>${esc(k)}</strong></dt><dd>${esc(v)}</dd>`).join("")}</dl>${x.link?`<p><a href="${esc(x.link)}">Original documentation ↗</a></p>`:""}</article>`).join("")}</section>`).join("")}</main></body></html>\n`;
for(const [p,s] of [['TECHNICAL-REGISTER.md',md],['technical-register/index.html',referenceShell(html,'../','technical-register','en')]]){
 if(process.argv.includes('--check')){if(read(p)!==s)throw Error('Stale generated register: '+p+'; run node scripts/generate-register.mjs');}
 else fs.writeFileSync(new URL('../'+p,import.meta.url),s);
}
console.log('Verified/generated '+groups.reduce((n,g)=>n+g.rows.length,0)+' technical records.');
