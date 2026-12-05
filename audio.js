'use strict';
const $=s=>document.querySelector(s),R=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lp=(a,b,t)=>a+(b-a)*t,DG=Math.PI/180;
const W=480,H=270,GY=232,WW=640,cv=$('#cv'),g=cv.getContext('2d');let RS=2;cv.width=W*RS;cv.height=H*RS;
let S={vol:.5,low:(navigator.hardwareConcurrency||8)<=4,op:.8,vib:true,bt:true};
try{Object.assign(S,JSON.parse(localStorage.getItem('lkS')||'{}'))}catch(e){}
const sv=()=>{try{localStorage.setItem('lkS',JSON.stringify(S))}catch(e){}};
let AC;function sfx(f,d=.08,t='square',v=.1,sl=0){if(!S.vol||(typeof RE!=='undefined'&&RE.mute))return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),n=AC.createGain(),c=AC.currentTime;o.type=t;o.frequency.setValueAtTime(f,c);if(sl)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+sl),c+d);n.gain.setValueAtTime(v*S.vol,c);n.gain.exponentialRampToValueAtTime(.001,c+d);o.connect(n);n.connect(AC.destination);o.start(c);o.stop(c+d)}catch(e){}}
const mkC=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};

/* ================= NHẠC NỀN =================
 menu (HUB/chọn nhân vật/map) · dora (map DORAEMON) · lc (map LINK·CLICK) · ts (TENSURA) · jk (JUJUTSU KAISEN) · ks (SHIKANOKO). Âm lượng theo thanh Âm thanh (S.vol). */
const MUS={"menu":"assets/audio/menu.mp3","dora":"assets/audio/dora.mp3","lc":"assets/audio/lc.mp3","sao1":"assets/audio/sao1.mp3","sao2":"assets/audio/sao2.mp3","sao3":"assets/audio/sao3.mp3","sao4":"assets/audio/sao4.mp3","dal1":"assets/audio/dal1.mp3","dal2":"assets/audio/dal2.mp3","dal3":"assets/audio/dal3.mp3","dal4":"assets/audio/dal4.mp3","ts":"assets/audio/ts.mp3","jk":"assets/audio/jk.mp3","ks":"assets/audio/ks.mp3"};
let INTRO=true,INTROM=true;const MA={};let mcur=null,mwant=null,mf=0,mug=false;
function mtrack(k){if(!MA[k]){const a=new Audio(MUS[k]);a.loop=true;a.preload='auto';MA[k]=a;
 if(/^https?:$/.test(location.protocol)){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const sr=AC.createMediaElementSource(a),n=AC.createGain();sr.connect(n);n.connect(AC.destination);a._g=n}catch(e){}}}return MA[k]}
function mplay(){if(INTROM||!mug||!mwant||document.hidden)return;const a=mtrack(mwant);
 if(mcur&&mcur!==a)mcur.pause();if(mcur!==a){mcur=a;a.currentTime=0;mf=0}
 if(AC&&AC.state==='suspended')AC.resume();if(a.paused)a.play().catch(()=>{})}
const SAOM={'Aincrad':'sao1','Alfheim Online':'sao2','GGO':'sao3','Underworld':'sao4'};
const DALM={'Thành Phố Shido':'dal1','Khu Dân Cư Tenguu':'dal2','Trường Raizen':'dal3','Bờ Sông Shido':'dal4'};
function musicFor(id){let k=null;
 if(id==='title'||id==='sel'||id==='hp'||id==='lgs'||id==='cd'||(id==='set'&&setBack==='title'))k='menu';
 else if(id===''){const sg=G&&G.stg;k=(sg&&sg.fr==='DORAEMON')?'dora':(sg&&sg.fr==='SWORD ART ONLINE'&&SAOM[sg.n])||(sg&&sg.fr==='DATE A LIVE'&&DALM[sg.n])||(sg&&sg.fr==='TENSURA'&&'ts')||(sg&&sg.fr==='JUJUTSU KAISEN'&&'jk')||(sg&&sg.fr==='SHIKANOKO'&&'ks')||'lc'}
 if(k){mwant=k;mplay()}}
['pointerdown','keydown','touchend'].forEach(e=>addEventListener(e,()=>{mug=true;mplay()},{passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(mcur)mcur.pause()}else mplay()});
setInterval(()=>{if(!mcur)return;mf=Math.min(1,mf+.06);const v=Math.max(0,Math.min(1,S.vol*(document.body.classList.contains('battle')?.7:1)*mf));if(mcur._g)mcur._g.gain.value=v;else mcur.volume=v},100);
mwant='menu';
