'use strict';
(()=> {
const int=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
const dice=(a,b)=>{if(!int(a,1,6)||!int(b,1,6))throw Error('dice');const value=6*(a-1)+b-1;return {value,accepted:value<32,bits:value<32?value.toString(2).padStart(5,'0'):null}};
const budget=(gb,kbps,frameMs,tagBits)=>{
 if(![32,64,128,256,512].includes(gb)||![8,16,24,32,64].includes(kbps)||![10,20,40].includes(frameMs)||![0,64,128].includes(tagBits))throw Error('budget');
 const frames=1000/frameMs,payloadBytes=Math.ceil(kbps*frameMs/8),payloadBits=payloadBytes*8;
 const payloadBps=2*frames*payloadBits,authBps=2*frames*tagBits,secretBps=payloadBps+authBps,bytesHour=secretBps*3600/8;
 return {frames,payloadBytes,payloadBps,authBps,secretBps,bytesHour,hours:gb*1e9/bytesHour,payloadMB:payloadBps*3600/8e6,authMB:authBps*3600/8e6};
};
const mod257=x=>((x%257)+257)%257;
const tag=(seq,cipher,a,b)=>mod257(a*(seq*16+cipher)+b);
const verify=(frame,a,b,last)=>{
 if(!frame||!int(frame.seq,0,15)||!int(frame.cipher,0,15)||!int(frame.tag,0,256)||!int(a,0,256)||!int(b,0,256)||!int(last,-1,15))return 'format';
 if(tag(frame.seq,frame.cipher,a,b)!==frame.tag)return 'auth';
 if(frame.seq<=last)return 'replay';
 return 'accepted';
};
const journey=mode=>{
 if(!['normal','tamper','replay'].includes(mode))throw Error('mode');
 const msg=10,key=6,a=7,b=11,seq=3,cipher=msg^key;
 const sent={seq,cipher,tag:tag(seq,cipher,a,b)};
 const received={...sent,cipher:mode==='tamper'?cipher^1:cipher};
 const verdict=verify(received,a,b,mode==='replay'?seq:seq-1);
 return {msg,key,sent,received,verdict,output:verdict==='accepted'?received.cipher^key:null};
};
const reserveLesson=(mode,step,direction)=>{
 if(!['normal','interrupt','rollback'].includes(mode)||!int(step,0,3)||!int(direction,0,1))throw Error('reserve lesson');
 const rolled=mode==='rollback'&&step>=2,stopped=rolled,marker=step===0||rolled?0:3,anchor=step===0?0:3;
 const state=step===0?'available':step===1?'reserved':mode==='normal'?'consumed':'retired';
 const selected=Array.from({length:12},(_,i)=>i<3?state:'available'),other=Array(12).fill('available');
 const status=step===0?0:step===1?1:mode==='normal'?(step===2?2:3):mode==='interrupt'?(step===2?4:5):(step===2?6:7);
 return {pools:direction===0?[selected,other]:[other,selected],marker,anchor,remaining:stopped?0:12-anchor,stopped,status};
};
const generationPlan=(gb,rate,write,link)=>{if(![gb,rate,write,link].every(n=>typeof n==='number'&&Number.isFinite(n)&&n>0)||gb>2048||rate>100000||write>100000||link>100000)throw Error('generation');const generationSeconds=gb*8000/rate,writeSeconds=gb*1000/write,copySeconds=gb*8000/link;return {generationSeconds,writeSeconds,copySeconds,prepareSeconds:generationSeconds+writeSeconds,totalSeconds:generationSeconds+writeSeconds+copySeconds}};
// Pure educational state machine; no actual key material or persistent state.
const generationTransition=(state,event)=>{
 if(!int(state,0,3)||!['start','source-fault','storage-fault','reset'].includes(event))throw Error('generation transition');
 if(event==='reset')return 0;
 if(state!==0)return state;
 return {'start':1,'source-fault':2,'storage-fault':3}[event];
};
const generationStages=state=>{
 if(!int(state,0,3))throw Error('generation state');
 return state===0?['idle','idle','idle','idle']:state===1?['done','done','done','done']:state===2?['done','blocked','idle','idle']:['done','done','done','blocked'];
};
window.OTPLifecycle={generationTransition,generationStages,generationPlan,reserveLesson,dice,budget,tag,verify,journey};
})();
