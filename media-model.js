'use strict';
(()=> {
const finite=(n,min,max)=>typeof n==='number'&&Number.isFinite(n)&&n>=min&&n<=max;
const integer=(n,min,max)=>finite(n,min,max)&&Number.isSafeInteger(n);
const modes=['voice','video','text','recording','photo','videoFile','file'];
const storage=(gb,peers,reserve)=>{
 if(!finite(gb,1,2048)||!integer(peers,1,100)||!finite(reserve,0,90))throw Error('storage');
 const total=Math.floor(gb*1e9),usable=Math.floor(total*(100-reserve)/100),direction=Math.floor(usable/peers/2);
 return {total,usable,direction,pair:2*direction,allocated:2*direction*peers,unallocated:total-2*direction*peers,relationships:peers,meshPairs:(peers+1)*peers/2};
};
const plan=o=>{
 if(!modes.includes(o.mode)||!integer(o.tag,0,256)||o.tag%8!==0||!integer(o.chunk,256,65536)||!integer(o.frame,10,100)||!finite(o.audio,1,512)||!finite(o.video,1,100000)||!finite(o.minutes,0.01,1440)||!finite(o.mb,0.000001,100000)||!integer(o.textBytes,1,10000000)||!integer(o.count,1,1000000))throw Error('plan');
 const s=storage(o.gb,o.peers,o.reserve),live=o.mode==='voice'||o.mode==='video',rate=o.audio+(o.mode==='video'?o.video:0),tagBytes=o.tag/8;
 let payload,frames,seconds,frameBytes;
 if(live){seconds=o.minutes*60;frames=Math.ceil(seconds*1000/o.frame);frameBytes=Math.ceil(rate*o.frame/8);payload=frames*frameBytes}
 else {payload=o.mode==='text'?o.textBytes:o.mode==='recording'?Math.ceil(o.audio*1000*o.minutes*60/8):Math.ceil(o.mb*1e6);frames=Math.ceil(payload/o.chunk)}
 const authentication=frames*tagBytes,one=payload+authentication,used=one*o.count,reverse=live?used:0;
 if(!Number.isSafeInteger(used)||!Number.isSafeInteger(used+reverse))throw Error('precision');
 const maxUnits=Math.floor(s.direction/one),remaining=Math.max(0,s.direction-used),fits=used<=s.direction;
 const hours=live?Math.floor(s.direction/(frameBytes+tagBytes))*o.frame/3600000:null;
 return {...s,live,payload,frames,authentication,one,used,reverse,totalUsed:used+reverse,maxUnits,remaining,fits,hours,perHour:live?(frameBytes+tagBytes)*3600000/o.frame:0};
};
const provisioning=(pairBytes,linkMbps,entropyMbps)=>{
 if(!integer(pairBytes,0,2048e9)||!finite(linkMbps,0.001,100000)||!finite(entropyMbps,0.000001,100000))throw Error('provisioning');
 return {copySeconds:pairBytes*8/(linkMbps*1e6),generationSeconds:pairBytes*8/(entropyMbps*1e6)};
};
const power=(redWh,blackWh,redW,blackW,eff,reserve)=>{
 if(!finite(redWh,0.1,1000)||!finite(blackWh,0.1,1000)||!finite(redW,0.01,1000)||!finite(blackW,0.01,1000)||!finite(eff,1,100)||!finite(reserve,0,90))throw Error('power');
 const factor=eff/100*(1-reserve/100),redHours=redWh*factor/redW,blackHours=blackWh*factor/blackW;
 return {redHours,blackHours,hours:Math.min(redHours,blackHours)};
};
const mixed=(o,items)=>{
 if(!Array.isArray(items)||items.length>100)throw Error('items');
 const s=storage(o.gb,o.peers,o.reserve);let outgoing=0,incoming=0;
 for(const item of items){if(!integer(item.count,0,1000000)||!['out','in','both'].includes(item.direction))throw Error('item');if(item.count===0)continue;
 const r=plan({...o,...item});if(r.live){outgoing+=r.used;incoming+=r.used}else{if(item.direction!=='in')outgoing+=r.used;if(item.direction!=='out')incoming+=r.used}
 if(!Number.isSafeInteger(outgoing)||!Number.isSafeInteger(incoming)||!Number.isSafeInteger(outgoing+incoming))throw Error('precision')}
 return {...s,outgoing,incoming,totalUsed:outgoing+incoming,outRemaining:Math.max(0,s.direction-outgoing),inRemaining:Math.max(0,s.direction-incoming),fits:outgoing<=s.direction&&incoming<=s.direction};
};
const charge=(redWh,blackWh,redChargeW,blackChargeW,eff)=>{if(!finite(redWh,.1,1000)||!finite(blackWh,.1,1000)||!finite(redChargeW,.01,1000)||!finite(blackChargeW,.01,1000)||!finite(eff,1,100))throw Error('charge');const redHours=redWh/(redChargeW*eff/100),blackHours=blackWh/(blackChargeW*eff/100);return {redHours,blackHours,parallelHours:Math.max(redHours,blackHours)}};
window.OTPMedia={modes,storage,plan,provisioning,power,mixed,charge};
})();
