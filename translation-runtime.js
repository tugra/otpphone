'use strict';
(()=>{const p=window.OTPTranslationData, inline={"next":"NÄCHSTES KAPITEL","index":"Themenverzeichnis","archive":"FORSCHUNGSARCHIV","library":"Quellenbibliothek","security":"Sicherheitsmodell","whitepaper":"Technisches Whitepaper (Englisch)","browse":"Alle Themen erkunden","math":"DAS MATHEMATISCHE PRINZIP","prob":"Das Chiffrat verändert die Nachrichtenwahrscheinlichkeit nicht.","deep":"TECHNISCHE VERTIEFUNG","open":"Technische Details öffnen","close":"Technische Details schließen","cases":" Fälle","newest":"Neueste Berichte ↓","oldest":"Älteste Berichte ↑","prev":"← Zurück","nextCase":"Weiter →","less":"Weniger anzeigen","all":"Alle anzeigen","title":"otpphone | Das Recht auf private Kommunikation"};
const maps={COPY:window.COPY,StoryPlain:window.StoryPlain?.locales,WireCopy:window.WireCopy?.locales,ThemeCopy:window.OTPTheme?.locales};
for(const k of Object.keys(p)){if(k.endsWith('Descriptions'))continue;const target=maps[k]||window[k]?.locales;if(!target)throw Error('Missing translation module: '+k);target.de=p[k]}
const say=(lang,key,tr,en)=>lang==="de"?inline[key]:lang==="tr"?tr:en;
const rec=(lang,group,index,slot,en,tr)=>lang==="de"?(slot===null?p[group][index]:p[group][index][slot]):lang==="tr"?tr:en;
window.OTPTranslations={say,rec,data:p,interactive:lang=>["en","tr","de"].includes(lang)};
})();
