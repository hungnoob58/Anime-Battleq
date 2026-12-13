'use strict';
/* ===== RPG MODE — SAVE (key riêng, có version + migration, không đụng save đối kháng) ===== */
const RPG_SAVE={
 key:'ab_rpg_save',bak:'ab_rpg_save_bak',ver:2,
 fresh(){return{v:2,gold:0,own:[],gc:{pity:0,total:0},party:[],mem:{},eq:[],st:{potion:3,stone:0,ticket:0},mat:{},zone:{forest:{open:1,clear:0}},q:{},daily:{date:'',q:{}},opened:{},pos:null,kills:0,uid:1}},
 migrate(d){const f=this.fresh();if(!d||typeof d!=='object')return f;
  const o={...f,...d};o.mem=d.mem&&typeof d.mem==='object'?d.mem:{};o.st={...f.st,...(d.st||{})};o.mat={...(d.mat||{})};o.eq=Array.isArray(d.eq)?d.eq:[];
  o.zone={...f.zone,...(d.zone||{})};o.q=d.q&&typeof d.q==='object'?d.q:{};o.party=Array.isArray(d.party)?d.party.slice(0,3):[];
  o.own=Array.isArray(d.own)?d.own.slice():o.party.slice();o.gc={...f.gc,...(d.gc||{})};o.party=o.party.filter(i=>o.own.includes(i));
  o.daily=d.daily&&typeof d.daily==='object'?{date:d.daily.date||'',q:d.daily.q||{}}:f.daily;o.opened=d.opened&&typeof d.opened==='object'?d.opened:{};o.pos=d.pos&&typeof d.pos==='object'?d.pos:null;
  for(const q in o.q){const s=o.q[q];if(s&&s.a===undefined)s.a=1}  // save phiên bản cũ: coi như đã nhận
  o.v=this.ver;delete o.run;return o},
 load(){try{const raw=localStorage.getItem(this.key);if(!raw)return this.fresh();
   try{return this.migrate(JSON.parse(raw))}catch(e){try{localStorage.setItem(this.bak,raw)}catch(_){}console.warn('RPG save hỏng, giữ bản sao ở',this.bak);return this.fresh()}}catch(e){return this.fresh()}},
 save(d){try{localStorage.setItem(this.key,JSON.stringify(d));return true}catch(e){console.warn('Không lưu được RPG save',e);return false}}
};
