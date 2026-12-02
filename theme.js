'use strict';
/* A local preference only. No network or tracking. */
(() => {
const key="otpphone-theme",root=document.documentElement,system=typeof matchMedia==="function"?matchMedia("(prefers-color-scheme: dark)"):null;
const valid=x=>["light","dark","system"].includes(x)?x:"system";
const resolve=(choice,dark)=>valid(choice)==="system"?(dark?"dark":"light"):choice;
let choice="system",lang="en";
try{choice=valid(localStorage.getItem(key))}catch{}
const dark=()=>!!system?.matches;
const icon=mode=>mode==="dark"?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20.8 14.4A9 9 0 0 1 9.6 3.2 9 9 0 1 0 20.8 14.4Z"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>';
const L={en:{light:"Light",dark:"Dark",switchLight:"Switch to light theme",switchDark:"Switch to dark theme",system:"Use system theme",active:"Current theme: "},tr:{light:"Açık",dark:"Koyu",switchLight:"Açık temaya geç",switchDark:"Koyu temaya geç",system:"Sistem temasını kullan",active:"Geçerli tema: "}};
function apply(){const mode=resolve(choice,dark());if(root.setAttribute)root.setAttribute("data-theme",mode);const b=document.getElementById("theme-toggle"),reset=document.getElementById("theme-system"),t=L[lang]||window.OTPLocale?.theme(lang)||L.en;if(b){b.innerHTML=icon(mode);b.setAttribute("aria-label",t.active+t[mode]+". "+(mode==="dark"?t.switchLight:t.switchDark));b.setAttribute("title",mode==="dark"?t.switchLight:t.switchDark);b.setAttribute("aria-pressed",String(mode==="dark"));b.onclick=()=>choose(mode==="dark"?"light":"dark")}if(reset){reset.textContent=t.system;reset.setAttribute("aria-pressed",String(choice==="system"));reset.onclick=()=>choose("system")}return mode}
function choose(next){choice=valid(next);try{localStorage.setItem(key,choice)}catch{}return apply()}
function mount(locale){lang=locale;apply()}
if(root.setAttribute)root.setAttribute("data-theme",resolve(choice,dark()));
if(system?.addEventListener)system.addEventListener("change",()=>apply());else if(system?.addListener)system.addListener(()=>apply());
window.OTPTheme={mount,choose,resolve,valid,current:()=>resolve(choice,dark()),preference:()=>choice};window.OTPTheme.locales=L;
})();