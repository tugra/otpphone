'use strict';
/* Reversible viewport-driven reveals. No scroll hijack, no geometry writes.
   Only explicitly selected content leaves move; header and sticky ancestors do not. */
(() => {
const clamp=v=>Math.max(0,Math.min(1,v));
const ease=v=>v*v*(3-2*v);
function frame(top,bottom,height,header=68){const band=Math.max(70,Math.min(210,height*.28)),lower=height-12,upper=header+12;const fromBottom=clamp((lower-top)/band),fromTop=clamp((bottom-upper)/band),p=ease(Math.min(fromBottom,fromTop));return {opacity:1,y:(1-p)*(fromBottom<fromTop?16:-12),progress:p}}
let stop=null;
function mount(){if(stop)stop();if(typeof requestAnimationFrame!=="function"||typeof window.addEventListener!=="function"||!document.querySelectorAll)return;
const reduced=typeof matchMedia==="function"?matchMedia("(prefers-reduced-motion: reduce)"):null;
const els=Array.from(document.querySelectorAll(".chapter .heading .num,.chapter .heading h2,.chapter .heading .intro,.story-intro h2,.story-intro p,.story-step h3,.story-step p,.studio-statement,.studio-pillars>div,.reading-paths .path-header,.reading-path,.plain-experiment>div:first-child,.editorial-note,.technical-disclosure>summary,.ex-head h3,.ex-head p,.atlas-head h3,.atlas-head p,.network-intro h3,.network-intro p,.chapter .cards>.card,.glossary-exhibit h3,.quote,.diagram .domain,.case-toolbar,.research-status,.studio-art figcaption,.product-intro-label,.chapter-link"));
const records=els.map(el=>({el,y:0,active:false,alpha:null}));let raf=0;
const clear=r=>{if(!r.active)return;r.el.style.removeProperty("--reveal-alpha");r.el.style.removeProperty("--reveal-y");r.el.removeAttribute("data-reveal");r.y=0;r.active=false;r.alpha=null};
const update=()=>{raf=0;if(reduced?.matches){records.forEach(clear);return}const height=window.innerHeight,header=document.getElementById("site-header")?.offsetHeight||68;
// Read all geometry first. Interleaving reads and writes can cause layout thrashing.
const plans=records.map(r=>{const el=r.el;if(!el.getClientRects().length||el.matches(":focus-within"))return null;
const box=el.getBoundingClientRect(),top=box.top-r.y,bottom=box.bottom-r.y;
if(bottom<header-180||top>height+180)return null;
const f=frame(top,bottom,height,header);return {y:Math.round(f.y*100)/100,alpha:Math.round(f.opacity*1000)/1000}});
for(let i=0;i<records.length;i++){const r=records[i],f=plans[i];if(!f){clear(r);continue}if(!r.active){r.el.setAttribute("data-reveal","active");r.active=true}if(r.alpha!==f.alpha){r.el.style.setProperty("--reveal-alpha",String(f.alpha));r.alpha=f.alpha}if(r.y!==f.y){r.el.style.setProperty("--reveal-y",f.y+"px");r.y=f.y}}};
const queue=()=>{if(!raf)raf=requestAnimationFrame(update)};
window.addEventListener("scroll",queue,{passive:true});window.addEventListener("resize",queue,{passive:true});document.addEventListener("toggle",queue,true);document.addEventListener("focusin",queue);document.addEventListener("focusout",queue);reduced?.addEventListener?.("change",queue);queue();
stop=()=>{window.removeEventListener("scroll",queue);window.removeEventListener("resize",queue);document.removeEventListener("toggle",queue,true);document.removeEventListener("focusin",queue);document.removeEventListener("focusout",queue);reduced?.removeEventListener?.("change",queue);if(raf)cancelAnimationFrame(raf);records.forEach(clear)};
}
window.OTPMotion={mount,frame};
})();