'use strict';
/* ===== RPG MODE 8.0 — SAVE (key riêng, có version + migration, không đụng save đối kháng) ===== */
const RPG_SAVE={
 key:'ab_rpg_save',bak:'ab_rpg_save_bak',ver:1,
 fresh(){return{v:1,gold:0,own:[],gc:{pity:0,total:0},party:[],mem:{},eq:[],st:{potion:3,stone:0,ticket:0},mat:{},zone:{forest:{open:1,clear:0}},q:{},kills:0,uid:1,run:null}},
 migrate(d){const f=this.fresh();if(!d||typeof d!=='object')return f;
  const o={...f,...d};o.mem=d.mem&&typeof d.mem==='object'?d.mem:{};o.st={...f.st,...(d.st||{})};o.mat={...(d.mat||{})};o.eq=Array.isArray(d.eq)?d.eq:[];
  o.zone={...f.zone,...(d.zone||{})};o.q=d.q&&typeof d.q==='object'?d.q:{};o.party=Array.isArray(d.party)?d.party.slice(0,3):[];o.own=Array.isArray(d.own)?d.own.slice():o.party.slice();o.gc={...f.gc,...(d.gc||{})};o.party=o.party.filter(i=>o.own.includes(i));o.v=this.ver;o.run=null;return o},
 load(){try{const raw=localStorage.getItem(this.key);if(!raw)return this.fresh();
   try{return this.migrate(JSON.parse(raw))}catch(e){try{localStorage.setItem(this.bak,raw)}catch(_){}console.warn('RPG save hỏng, giữ bản sao ở',this.bak);return this.fresh()}}catch(e){return this.fresh()}},
 save(d){try{localStorage.setItem(this.key,JSON.stringify(d));return true}catch(e){console.warn('Không lưu được RPG save',e);return false}}
};
