'use strict';
// EN/TR compatibility for historical explorer. New translations target narrative.js.
(()=>{const packs={},beta={},label={},has=()=>false,say=(lang,key,tr,en)=>lang==='tr'?tr:en,rec=(lang,group,index,slot,en,tr)=>lang==='tr'?tr:en,numberLocale=lang=>lang==='tr'?'tr-TR':'en-US';window.OTPTranslations={say,rec,has,packs,beta,label,numberLocale,interactive:lang=>lang==='en'||lang==='tr'};})();
