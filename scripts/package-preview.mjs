#!/usr/bin/env node
// Package only the public runtime from a committed snapshot. Never copy research docs or .git.
import {readFileSync, readdirSync, statSync, copyFileSync, mkdirSync, existsSync, writeFileSync} from 'node:fs';
import {resolve,dirname,join,basename} from 'node:path';
const [source,destination,release='preview']=process.argv.slice(2);
if(!source||!destination)throw Error('Usage: package-preview.mjs SOURCE DESTINATION [RELEASE]');
const src=resolve(source),dest=resolve(destination);
if(src===dest||dest.startsWith(src+'/'))throw Error('Destination must be outside source snapshot');
const html=['index.html','research-explorer.html'].map(n=>readFileSync(join(src,n),'utf8')).join('\n');
const names=new Set(['index.html','research-explorer.html','reference.css','shared.css','shared-ui.js','research/en/index.html','research/tr/index.html','llms.txt','whitepaper/index.html','whitepaper/tr/index.html','technical-register/index.html','technical-register/tr/index.html','provisioning/en/index.html','provisioning/tr/index.html','provisioning/de/index.html','research/de/index.html','research/fr/index.html','provisioning/fr/index.html']);
for(const m of html.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)="([^"]+)"/gi)){
 const path=m[1];
 if(/^https:\/\/tugrateng\.com\/otpphone\/(?:research-explorer\.html)?$/.test(path)&&/rel="canonical"/.test(m[0]))continue;
 if(!/^(?:[a-zA-Z0-9_-]+\.(?:js|css)|assets\/[a-zA-Z0-9_.-]+\.(?:svg|png|jpe?g|webp|ico))$/.test(path))throw Error('Unexpected public reference: '+path);
 names.add(path);
}
if(!['site.js','content.js','theme.js','app.js','otp-model.js','lifecycle.js','media-model.js','narrative.js','narrative-motion.js','device.js','shared.css','shared-ui.js','archive-chrome.css'].every(n=>names.has(n)))throw Error('Runtime manifest incomplete');
for(const entry of readdirSync(join(src,'assets'),{withFileTypes:true})){
 if(!entry.isFile()||!/^[-a-zA-Z0-9_]+\.(svg|png|jpe?g|webp|ico)$/i.test(entry.name))continue;
 names.add('assets/'+entry.name);
}
for(const name of names){const file=join(src,name);if(!existsSync(file)||!statSync(file).isFile())throw Error('Missing runtime asset: '+name)}
if(existsSync(dest))throw Error('Refusing to overwrite existing preview destination: '+dest);
for(const name of names){const target=join(dest,name);mkdirSync(dirname(target),{recursive:true});copyFileSync(join(src,name),target)}
writeFileSync(join(dest,'preview-release.txt'),release+'\n');
console.log('Packaged '+names.size+' runtime files; only allowlisted public reference pages, no private documentation or tests.');
