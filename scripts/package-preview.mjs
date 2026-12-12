#!/usr/bin/env node
// Package only the public runtime from a committed snapshot. Never copy research docs or .git.
import {readFileSync, statSync, copyFileSync, mkdirSync, existsSync, writeFileSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {localeFiles,injectLocaleRuntime,referenceAlternates,firstPaintRuntime,v2Catalog,v2CopyRuntime} from './locale-package.mjs';
const [source,destination,release='preview',mode]=process.argv.slice(2);
if(mode&&mode!=='--review')throw Error('Unknown packaging mode');
const review=mode==='--review';
if(!source||!destination)throw Error('Usage: package-preview.mjs SOURCE DESTINATION [RELEASE]');
const src=resolve(source),dest=resolve(destination);
if(src===dest||dest.startsWith(src+'/'))throw Error('Destination must be outside source snapshot');
const html=readFileSync(join(src,'index.html'),'utf8');
const names=new Set(['index.html','reference.css','shared.css','shared-ui.js','research/en/index.html','research/tr/index.html','llms.txt','whitepaper/index.html','whitepaper/tr/index.html','technical-register/index.html','technical-register/tr/index.html','provisioning/en/index.html','provisioning/tr/index.html']);
for(const m of html.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)="([^"]+)"/gi)){
 const path=m[1];
 if(/^https:\/\/tugrateng\.com\/otpphone\/(?:research-explorer\.html)?$/.test(path)&&/rel="canonical"/.test(m[0]))continue;
 if(!/^(?:[a-zA-Z0-9_-]+\.(?:js|css)|assets\/[a-zA-Z0-9_.-]+\.(?:svg|png|jpe?g|webp|ico))$/.test(path))throw Error('Unexpected public reference: '+path);
 names.add(path);
}
if(!['app.js','otp-model.js','lifecycle.js','media-model.js','narrative.js','narrative-motion.js','touch-device.js','shared.css','shared-ui.js','first-paint.js'].every(n=>names.has(n)))throw Error('Runtime manifest incomplete');
// Only assets actually used by the current narrative and reference shell.
for(const asset of ['assets/wordmark.svg','assets/wordmark-dark.svg'])names.add(asset);
for(const name of names){const file=join(src,name);if(!existsSync(file)||!statSync(file).isFile())throw Error('Missing runtime asset: '+name)}
if(existsSync(dest))throw Error('Refusing to overwrite existing preview destination: '+dest);
const read=path=>readFileSync(join(src,path),'utf8');
const localized=localeFiles(read,review),v2=v2Catalog(read,review);
const pageHTML=(html,name,root)=>{let out=referenceAlternates(html,name,read);const code=out.match(/<html\b[^>]*\blang="([^"]+)"/)?.[1];if(name!=='index.html'&&v2[code])out=out.replace(/<html\b/,'<html data-v2="true"').replace('</head>','<link rel="stylesheet" href="'+root+'v2-layout.css"></head>');if(!out.includes('name="color-scheme"'))out=out.replace('</head>','<meta name="color-scheme" content="light dark"></head>');if(!/<link\b[^>]*\brel="icon"/i.test(out))out=out.replace('</head>','<link rel="icon" type="image/svg+xml" href="'+root+'assets/icon.svg"></head>');if(localized['locale-runtime.js'])out=injectLocaleRuntime(out,root,review);return out;};
for(const name of names){const target=join(dest,name);mkdirSync(dirname(target),{recursive:true});if(name.endsWith('.html')){const root=name==='index.html'?'': '../'.repeat(name.split('/').length-1);writeFileSync(target,pageHTML(read(name),name,root));}else if(name==='first-paint.js')writeFileSync(target,firstPaintRuntime(read,review));else if(name==='v2-copy.js')writeFileSync(target,v2CopyRuntime(read,review));else copyFileSync(join(src,name),target)}
for(const [name,content] of Object.entries(localized)){const target=join(dest,name);mkdirSync(dirname(target),{recursive:true});writeFileSync(target,name.endsWith('.html')?pageHTML(content,name,'../../'):content);}
writeFileSync(join(dest,'research-explorer.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="https://tugrateng.com/otpphone/"><meta http-equiv="refresh" content="0;url=./#research"><title>otpphone</title></head><body><a href="./#research">otpphone</a></body></html>');
writeFileSync(join(dest,'preview-release.txt'),release+'\n');
console.log('Packaged '+names.size+' runtime files; only allowlisted public reference pages, no private documentation or tests.');
