'use strict';
/* ================= MULTIVERSE REGISTRY =================
 Thêm franchise mới: MV.reg({name, chars:[...], stages:[...]}) — engine không cần sửa.
 Stage layer: [tênLayer, parallax]; tự thêm layer mới bằng LY.tênLayer = ()=>{...} */
const MV={fr:[],reg(f){this.fr.push(f)},chars(){return this.fr.flatMap(f=>f.chars.map(c=>({...c,fr:f.name})))},stages(){return this.fr.flatMap(f=>f.stages.map(s=>({...s,fr:f.name})))}};
const M=o=>({su:5,ac:3,rc:10,d:30,hs:16,bs:10,kb:[2,0],hsp:4,sh:1,bx:[8,-40,24,14],...o});
MV.reg({name:'LINK·CLICK',chars:[
{id:'xiaoshi',n:'Cheng Xiaoshi',role:'Người xuyên ảnh',col:'#7aa8ff',hp:1000,spd:1.9,jmp:7.4,dodge:'photo',
 mv:{a1:M({nx:'a2'}),a2:M({d:34,kb:[2.4,0],bx:[8,-36,26,14],nx:'a3'}),
 a3:M({su:7,rc:18,d:55,bx:[8,-26,32,18],kb:[5,-5],hs:26,hsp:7,sh:3,mvx:2}),
 s1:M({nm:'CHỤP ẢNH',su:9,ac:1,rc:16,d:52,bx:null,pr:{vx:7,y:-32,w:18,h:14,life:80,t:'cam'},cd:46}),
 s2:M({nm:'BƯỚC ẢNH',su:3,ac:8,rc:13,d:66,bx:[0,-46,40,46],mvx:7.5,kb:[3,-4.5],hs:22,cd:105,inv:14,hsp:6,sh:2}),
 ult:M({nm:'ĐIỂM NÚT THỜI GIAN',ev:'x_ult',su:8,ac:38,rc:16,d:27,rehit:6,bx:[-20,-60,180,70],kb:[.6,-1.2],hs:20,hsp:2,fin:{d:110,kb:[9,-7],hsp:14,sh:9},mvx:.8})}},
{id:'luguang',n:'Lu Guang',role:'Người quan sát',col:'#cfe6ff',hp:1050,spd:1.6,jmp:7,
 mv:{a1:M({su:6,d:32,bx:[8,-40,30,14],nx:'a2'}),a2:M({su:6,d:34,bx:[8,-28,34,16],kb:[2.6,0],nx:'a3'}),
 a3:M({su:8,rc:18,d:50,bx:[6,-70,26,66],kb:[1.5,-6.5],hs:28,hsp:7,sh:3}),
 s1:M({nm:'ÁNH MẮT',su:10,ac:1,rc:18,d:24,bx:null,pr:{vx:4.6,y:-34,w:20,h:20,life:100,t:'eye'},fx:'slow',fxT:240,cd:76,obs:1}),
 s2:M({nm:'CHỈ DẪN',su:6,ac:6,rc:18,d:64,bx:[2,-76,32,76],kb:[1,-8],hs:30,cd:96,hsp:7,sh:3,mvx:1.2,cdr:1}),
 ult:M({nm:'ĐIỂM QUAN SÁT',ev:'l_ult',su:10,ac:34,rc:16,d:30,rehit:8,bx:[-100,-70,320,80],kb:[.5,-1],hs:20,fx:'slow',fxT:300,hsp:2,fin:{d:88,kb:[7,-6],hsp:14,sh:9}})}},
{id:'qiaoling',n:'Qiao Ling',role:'Cân bằng · phản đòn',col:'#ff8fc0',hp:1000,spd:1.8,jmp:7.2,
 mv:{a1:M({su:5,d:28,rc:9,nx:'a2'}),a2:M({su:5,d:30,rc:10,bx:[8,-38,28,14],nx:'a3'}),
 a3:M({su:7,rc:17,d:48,bx:[8,-30,32,18],kb:[4.5,-4.5],hs:24,hsp:6,sh:3,mvx:2}),
 s1:M({nm:'PHẢN ĐÒN',su:5,ac:6,rc:15,d:58,bx:[0,-48,40,48],inv:13,kb:[4,-5],hs:24,cd:90,hsp:7,sh:3}),
 s2:M({nm:'KẾT NỐI',su:9,ac:1,rc:16,d:22,bx:null,pr:{vx:5,y:-30,w:18,h:16,life:80,t:'bear'},pn:3,pg:5,cd:100}),
 ult:M({nm:'KẾT NỐI ĐÔI MẮT',ev:'q_ult',su:9,ac:36,rc:16,d:28,rehit:6,bx:[-80,-64,240,70],kb:[.6,-1.2],hs:20,hsp:2,fx:'slow',fxT:150,haste:420,fin:{d:90,kb:[8,-7],hsp:14,sh:9}})}},
{id:'tianchen',n:'Li Tianchen',role:'Điều khiển',col:'#ff5c7c',hp:980,spd:1.8,jmp:7.2,
 mv:{a1:M({su:5,d:28,rc:9,nx:'a2'}),a2:M({su:5,d:30,rc:10,nx:'a3'}),
 a3:M({su:7,rc:17,d:48,bx:[8,-30,32,18],kb:[4.5,-4.5],hs:24,hsp:6,sh:3,mvx:2}),
 s1:M({nm:'DẤU ẤN',su:9,ac:1,rc:15,d:34,bx:null,pr:{vx:6,y:-32,w:18,h:18,life:90,t:'seal'},fx:'mark',cd:56}),
 s2:M({nm:'KHỐNG CHẾ',su:8,ac:5,rc:18,d:46,bx:[4,-50,44,50],kb:[1.5,-3],hs:34,fx:'ctl',cd:110,hsp:6,sh:2}),
 ult:M({nm:'CON RỐI',ev:'t_ult',su:9,ac:36,rc:16,d:31,rehit:8,bx:[-100,-70,280,80],kb:[.5,-1],hs:20,fx:'lock',lockT:260,hsp:2,fin:{d:94,kb:[8,-7],hsp:14,sh:9}})}},
{id:'tianxi',n:'Li Tianxi',role:'Xâm nhập ký ức',col:'#e090ff',hp:950,spd:2.1,jmp:7.6,
 mv:{a1:M({su:4,d:24,rc:8,nx:'a2'}),a2:M({su:4,d:26,rc:9,nx:'a3'}),
 a3:M({su:6,rc:16,d:44,bx:[8,-26,32,18],kb:[4.5,-4.5],hs:24,hsp:6,sh:3,mvx:2.4}),
 s1:M({nm:'MÈO ẢNH',su:8,ac:1,rc:14,d:36,bx:null,pr:{vx:6,y:-30,w:20,h:16,life:90,t:'cat'},fx:'mark',cd:56}),
 s2:M({nm:'BƯỚC KÝ ỨC',su:11,ac:6,rc:15,d:68,bx:[4,-46,36,46],kb:[3,-5],hs:22,cd:112,tp:1,hsp:6,sh:2}),
 ult:M({nm:'NHẬP ẢNH',ev:'i_ult',su:9,ac:26,rc:14,d:34,rehit:6,bx:[-60,-70,180,80],tp:1,kb:[1.5,-3],hs:20,hsp:6,sh:3,fin:{d:80,kb:[7,-6],hsp:14,sh:8}})}}],
stages:[
{n:'Time Photo Studio',sky:['#241a52','#4b3c9a'],fl:'#2f2563',gl:'#c8b0ff',env:'mote',L:[['pic',.55]],pic:1},
{n:'City Street',sky:['#080c26','#26357a'],fl:'#1f2650',gl:'#8fa8ff',env:'rain',L:[['pic',.55]],pic:1},
{n:'Memory Dimension',sky:['#150c40','#5a3aa8'],fl:'#2a1d66',gl:'#b99cff',env:'mote',L:[['pic',.55]],pic:1},
{n:'Old Town',sky:['#6f8fd0','#f4cfa4'],fl:'#6b5a58',gl:'#ffe2b8',env:'mote',L:[['pic',.55]],pic:1},
{n:'Rooftop',sky:['#3a2a6a','#f08a6a'],fl:'#3a3050',gl:'#ff9a80',env:'ember',L:[['pic',.55]],pic:1},
{n:'Future Lab',sky:['#050b28','#12306a'],fl:'#0d1d48',gl:'#5ad0ff',env:'mote',L:[['pic',.55]],pic:1}]});


const gv=o=>M({su:9,ac:1,rc:16,bx:null,...o});
MV.reg({name:'DORAEMON',chars:[
{id:'doraemon',n:'Doraemon',role:'Đa dụng · kiểm soát',col:'#3aa0ff',hp:1020,spd:1.75,jmp:7.2,
 mv:{a1:M({su:6,ac:1,rc:10,d:18,bx:null,pr:{vx:11,y:-30,w:18,h:14,life:50,t:'airc'},kb:[1.2,0],hs:10,hsp:3,sh:1,nx:'a2'}),a2:M({su:6,ac:1,rc:10,d:20,bx:null,pr:{vx:11,y:-30,w:18,h:14,life:50,t:'airc'},kb:[1.5,0],hs:10,hsp:3,sh:1,nx:'a3'}),
 a3:M({su:9,ac:1,rc:17,d:34,bx:null,pr:{vx:9,y:-30,w:30,h:24,life:60,t:'airc'},kb:[5,-4],hs:22,hsp:6,sh:3}),
 s1:M({nm:'CỬA THẦN KỲ',su:9,ac:1,rc:14,d:0,bx:null,door:1,inv:16,cd:34,cd2:150}),
 s2:M({nm:'CHONG CHÓNG TRE · MƯA BÁNH RÁN',su:4,ac:34,rc:26,d:0,bx:null,fly:1,inv:38,cd:110,ev:'rain',rn:6,rm:M({su:0,ac:0,rc:0,bx:null,d:14,kb:[.4,-1.4],hs:8,hsp:1,sh:1,ub:1})}),
 s3:M({nm:'TÚI THẦN KỲ',cd:84,rnd:[
  gv({nm:'ĐẠI BÁC KHÔNG KHÍ',su:14,rc:24,d:70,pr:{vx:6,y:-30,w:44,h:36,life:80,t:'airc'},kb:[11,-5],hs:30,hsp:9,sh:5}),
  gv({nm:'SÚNG LAZE',su:8,rc:16,d:22,pr:{vx:13,y:-32,w:30,h:10,life:60,t:'laser'},pn:5,pg:4,kb:[1.5,0],hs:14,hsp:4,sh:1}),
  gv({nm:'ĐÈN PIN LÀM CHẬM',su:9,rc:18,d:16,pr:{vx:6,y:-32,w:38,h:30,life:70,t:'torch'},fx:'slow',fxT:240,kb:[1,0],hs:18}),
  gv({nm:'BOM HẸN GIỜ',su:10,rc:20,d:0,ev:'bomb'})]}),
 ult:M({nm:'MÁY THỜI GIAN · BÃO THỜI GIAN',su:14,ac:1,rc:24,d:0,bx:null,rew:1,inv:50,ev:'dult'})}},
{id:'nobita',n:'Nobita Nobi',role:'Tầm xa · phản công',col:'#ffd84c',hp:960,spd:1.7,jmp:7.2,
 mv:{a1:M({su:6,ac:1,rc:10,d:18,bx:null,pr:{vx:13,y:-33,w:24,h:8,life:55,t:'bul'},kb:[1.2,0],hs:10,hsp:3,sh:1,nx:'a2'}),a2:M({su:6,ac:1,rc:10,d:20,bx:null,pr:{vx:13,y:-33,w:24,h:8,life:55,t:'bul'},kb:[1.5,0],hs:10,hsp:3,sh:1,nx:'a3'}),
 a3:M({su:9,ac:1,rc:17,d:38,bx:null,pr:{vx:16,y:-33,w:34,h:10,life:60,t:'bul'},kb:[5,-4],hs:22,hsp:6,sh:3}),
 s1:M({nm:'THIỆN XẠ · 3 PHÁT',su:22,ac:1,rc:22,d:46,bx:null,pr:{vx:22,y:-33,w:34,h:10,life:50,t:'bul'},pn:3,pg:6,stream:1,kb:[3,-2],hs:16,hsp:5,sh:3,cd:84}),
 s2:M({nm:'NÉ & XẢ ĐẠN',su:5,ac:1,rc:18,d:28,bx:null,pr:{vx:14,y:-33,w:26,h:9,life:60,t:'bul'},pn:3,pg:3,hop:1,inv:22,kb:[3,-2],hs:14,hsp:4,sh:2,cd:110}),
 s3:M({nm:'BÌNH TĨNH',su:10,ac:1,rc:34,d:0,bx:null,calm:1,cd:150}),
 ult:M({nm:'PHẢN XẠ THIÊN TÀI · TRIỆU HỒI DORAEMON',ev:'ndora',su:12,ac:44,rc:14,d:22,rehit:4,bx:[10,-44,320,22],kb:[1.2,-1.6],hs:10,hsp:3,sh:2,fin:{d:130,kb:[8,-6],hsp:14,sh:8}})}}],
stages:[
{n:"Nobita's Room",sky:['#bfe0b0','#efe2b4'],fl:'#a9c88b',gl:'#fff0c0',env:'mote',L:[['pic',.55]],pic:1},
{n:'Empty Lot',sky:['#8fd0ff','#c8f0a0'],fl:'#7bb85a',gl:'#e8ffc0',env:'mote',L:[['pic',.55]],pic:1},
{n:'School',sky:['#aec6d8','#d8dccc'],fl:'#b4b8a8',gl:'#f0f0e0',env:'mote',L:[['pic',.55]],pic:1},
{n:'Future City',sky:['#9cd0f0','#e4f0f8'],fl:'#7890a8',gl:'#b8f0ff',env:'mote',L:[['pic',.55]],pic:1}]});


/* ================= SWORD ART ONLINE: Kirito + Asuna + 4 bản đồ ================= */
MV.reg({name:'SWORD ART ONLINE',chars:[
{id:'kirito',n:'Kirito',role:'Song kiếm · liên hoàn · LINK Asuna',col:'#5aa8ff',hp:1020,spd:1.9,jmp:7.4,duo:'asuna',
 mv:{a1:M({su:5,d:25,rc:9,nx:'a2'}),a2:M({su:5,d:28,rc:10,kb:[2.4,0],bx:[8,-38,30,14],nx:'a3'}),
 a3:M({su:7,rc:17,d:50,bx:[8,-30,34,18],kb:[5,-5],hs:26,hsp:7,sh:3,mvx:2.4}),
 s1:M({nm:'STAR SLASH',su:8,ac:16,rc:16,d:15,rehit:4,bx:[0,-56,92,64],kb:[1,-2],hs:14,hsp:3,sh:2,mvx:3,fin:{d:46,kb:[6,-6],hsp:10,sh:5},cd:72,en:6}),
 s2:M({nm:'PHANTOM DASH',su:3,ac:10,rc:13,d:56,bx:[0,-48,66,48],kb:[3.5,-5],hs:22,mvx:9,inv:12,hsp:6,sh:2,cd:104,en:7}),
 s3:M({nm:'VERTICAL ARC',su:9,ac:22,rc:20,d:24,rehit:5,fly:true,bx:[6,-104,84,112],kb:[.6,-6],hs:18,hsp:3,sh:2,fin:{d:54,kb:[4,-10],hsp:12,sh:6},cd:190,en:9}),
 ult:M({nm:'INFINITE SWORD',su:10,ac:40,rc:18,d:22,rehit:5,bx:[-130,-112,330,124],kb:[.6,-1.2],hs:20,hsp:2,fin:{d:112,kb:[9,-7],hsp:14,sh:9},mvx:.6})}},
{id:'asuna',n:'Asuna',role:'Tốc độ · hồi phục · LINK Kirito',col:'#ff7ad0',hp:960,spd:2.05,jmp:7.5,duo:'kirito',
 mv:{a1:M({su:4,d:22,rc:8,nx:'a2'}),a2:M({su:4,d:25,rc:9,kb:[2.2,0],bx:[8,-38,32,14],nx:'a3'}),
 a3:M({su:6,rc:16,d:46,bx:[8,-30,34,18],kb:[4.6,-4.6],hs:24,hsp:6,sh:3,mvx:2.6}),
 s1:M({nm:'SACRED SLASH',su:7,ac:12,rc:16,d:24,rehit:6,bx:[0,-52,86,56],kb:[2,-3],hs:16,hsp:4,sh:2,mvx:5,fin:{d:40,kb:[6,-4],hsp:9,sh:4},cd:70,en:6}),
 s2:M({nm:'HEALING WIND',su:10,ac:6,rc:18,d:20,bx:[-30,-64,120,64],kb:[2,-3],hs:14,hsp:3,sh:1,ev:'sao_heal',cd:200,en:8}),
 s3:M({nm:'HOLY LANCE',su:12,ac:6,rc:22,d:82,bx:[0,-58,300,40],kb:[8,-5],hs:28,hsp:9,sh:5,mvx:4,cd:140,en:8}),
 ult:M({nm:'STACIA',su:12,ac:40,rc:18,d:11,rehit:3,bx:[-10,-92,180,92],kb:[.5,-1.2],hs:16,hsp:2,mvx:2,fin:{d:110,kb:[9,-7],hsp:14,sh:9}})}}],
stages:[
{n:'Aincrad',sky:['#6aa8ff','#cfe6ff'],fl:'#5a6890',gl:'#bcd8ff',env:'mote',L:[['pic',.55]],pic:1},
{n:'Alfheim Online',sky:['#150c50','#4a3aa8'],fl:'#2a2670',gl:'#b99cff',env:'mote',L:[['pic',.55]],pic:1},
{n:'GGO',sky:['#5a8ad8','#c8dcf4'],fl:'#6a7088',gl:'#ffd8b0',env:'mote',L:[['pic',.55]],pic:1},
{n:'Underworld',sky:['#1a0c50','#5a3aa8'],fl:'#2a1d70',gl:'#9c7cff',env:'ember',L:[['pic',.55]],pic:1}]});


/* ================= SPRITE ANIMATION =================
 Atlas mỗi nhân vật: 8 cột × 3 hàng, ô 160×90 logic (@2x = 320×180, neo chân = 56,86), cắt từ 5 sheet Animation riêng (hàng "Side"), đã xoá nền.
 Thêm nhân vật mới: thêm {id} vào SPD + 1 atlas cùng bố cục. SC = tỉ lệ thu nhỏ khi nạp. */
const SPD={xiaoshi:{a:'assets/sprites/xiaoshi_atlas.png',p:'assets/portraits/xiaoshi.jpg'},luguang:{a:'assets/sprites/luguang_atlas.png',p:'assets/portraits/luguang.jpg'},qiaoling:{a:'assets/sprites/qiaoling_atlas.png',p:'assets/portraits/qiaoling.jpg'},tianchen:{a:'assets/sprites/tianchen_atlas.png',p:'assets/portraits/tianchen.jpg'},tianxi:{a:'assets/sprites/tianxi_atlas.png',p:'assets/portraits/tianxi.jpg'}};
SPD.doraemon={a:'assets/sprites/doraemon_atlas.png',p:'assets/portraits/doraemon.jpg',r:6,spa:{"idle": [0, 1, 0], "walk": [2, 3], "run": [2, 4, 3, 5, 6, 7], "jump": [8, 9], "atk1": [10, 11], "atk2": [12, 13], "hurt": [14, 15], "death": [16, 17], "skill": [18], "s1": [19, 20, 21, 22, 23, 24, 25], "s2": [26, 27, 28, 8, 9, 29, 30], "s3": [18, 10, 11, 12, 31, 13, 32, 33], "ult": [34, 35, 36, 37, 38, 39, 40, 41]}};
SPD.nobita={a:'assets/sprites/nobita_atlas.png',p:'assets/portraits/nobita.jpg',r:6,spa:{"idle": [0, 1, 0], "walk": [2, 3], "run": [2, 4, 3, 5, 6, 7], "jump": [4, 5], "atk1": [8, 9], "atk2": [10, 11], "hurt": [12, 13], "death": [14, 15], "skill": [11], "s1": [16, 17, 8, 9, 10, 18, 11], "s2": [19, 20, 21, 22, 23, 24, 25], "s3": [26, 27, 28, 29, 30, 31, 32], "ult": [33, 34, 35, 36, 37, 38, 39, 40]}};
SPD.kirito={a:'assets/sprites/kirito_atlas.png',p:'assets/portraits/kirito.png',r:6,spa:{"idle":[0,1,2,3],"walk":[5,6,7,8,9,10],"run":[6,7,9,10],"jump":[12,13],"hurt":[15,16],"death":[17],"skill":[23],"a1":[22,23],"a2":[25,24],"a3":[26,27],"s1":[27,28,29],"s2":[23,26,25],"s3":[24,28,29,27],"ult":[28,30,31,30],"lk":[28,30,31,30]}};
SPD.kirito_x={a:'assets/sprites/kirito_x_atlas.png',p:'assets/portraits/kirito.png',r:6,spa:{"idle":[0,1,2,3],"walk":[5,6,7,8,9,10],"run":[6,7,9,10],"jump":[12,13],"hurt":[15,16],"death":[17],"skill":[23],"a1":[23,24],"a2":[25,24],"a3":[26,27],"s1":[23,24,25],"s2":[26,27,33],"s3":[25,33,30],"ult":[30,31,32,31],"lk":[31,32,31,32]}};
SPD.asuna_x={a:'assets/sprites/asuna_x_atlas.png',p:'assets/portraits/asuna.png',r:6,spa:{"idle":[0,1,2,3],"walk":[5,6,7,8,9,10],"run":[6,7,9,10],"jump":[12,13],"hurt":[14,14],"death":[16],"skill":[22],"a1":[22,23],"a2":[24,25],"a3":[26,27],"s1":[22,23,24],"s2":[25,26],"s3":[27,28],"ult":[29,30,29],"lk":[29,30,30,29]}};
SPD.asuna={a:'assets/sprites/asuna_atlas.png',p:'assets/portraits/asuna.png',r:6,spa:{"idle": [0, 1, 2], "walk": [3, 5], "run": [3, 4, 5, 6, 7], "jump": [17, 17], "skill": [11], "hurt": [39, 40], "death": [41, 42], "a1": [10, 11, 12], "a2": [13, 14, 12], "a3": [24, 25, 26, 29], "s1": [16, 18, 19, 20, 21], "s2": [17, 18, 27, 28, 29], "s3": [30, 31, 32, 33, 34, 35, 36, 37, 38], "ult": [30, 31, 32, 34, 35, 36, 38, 29]}};
SPD.rimuru={a:'assets/sprites/rimuru_atlas.png',p:'assets/portraits/rimuru.png',r:3,spa:{"idle":[0,1,2,1],"walk":[3,4],"run":[4,5,6,5],"jump":[9,10],"hurt":[8,13],"death":[20],"skill":[16],"a1":[16,17],"a2":[18],"a3":[14,15],"s1":[16,17,18],"s2":[14,15,7],"s3":[19,18,16,7],"ult":[16,17,14,7,15,7]}};
SPD.milim={a:'assets/sprites/milim_atlas.png',p:'assets/portraits/milim.png',r:3,spa:{"idle":[0,7,8,7],"walk":[1,2],"run":[2,3,4,3],"jump":[10,11],"hurt":[14,15],"death":[13],"skill":[4],"a1":[3,4],"a2":[9,10],"a3":[11,12],"s1":[4,5,9],"s2":[5,6],"s3":[16,12],"ult":[16,17,17,16]}};
SPD.veldora={a:'assets/sprites/veldora_atlas.png',p:'assets/portraits/veldora.png',r:3,spa:{"idle":[1,2,3,2],"walk":[3,4],"run":[4,5,6,5],"jump":[8,9],"hurt":[10,11],"death":[20],"skill":[19],"a1":[5,6],"a2":[12,13],"a3":[7,14],"s1":[19,5],"s2":[14,7],"s3":[16,17,14,7],"ult":[19,14,7,19]}};
SPD.noko={a:'assets/sprites/noko_atlas.png',p:'assets/portraits/noko.png',r:3,spa:{"idle":[0,1,2,1],"walk":[3,4],"run":[13,14,15,14],"jump":[6,5],"hurt":[7,16],"death":[17],"skill":[8],"a1":[10,9],"a2":[12,5],"a3":[8,5],"s1":[8,9],"s2":[6,7,5],"s3":[6,5,8,7],"ult":[6,8,7,8,6]}};
SPD.torako={a:'assets/sprites/torako_atlas.png',p:'assets/portraits/torako.png',r:3,spa:{"idle":[0,1,2,1],"walk":[3,4],"run":[11,12,13,12],"jump":[5,4],"hurt":[14,11],"death":[15,16],"skill":[5],"a1":[8,9],"a2":[10,12],"a3":[5,3],"s1":[5,3,4],"s2":[10,11,8],"s3":[5,3,12,13],"ult":[5,3,12,13,5]}};
SPD.anko={a:'assets/sprites/anko_atlas.png',p:'assets/portraits/anko.png',r:3,spa:{"idle":[0,1,2,1],"walk":[9,10],"run":[5,6,7,6],"jump":[15,11],"hurt":[3,12],"death":[8,17],"skill":[4],"a1":[13,12],"a2":[14,16],"a3":[4,15],"s1":[13,14,16],"s2":[4,5,6],"s3":[14,15,16,4],"ult":[4,14,15,16,4]}};
SPD.meme={a:'assets/sprites/meme_atlas.png',p:'assets/portraits/meme.png',r:3,spa:{"idle":[0,1,2,1],"walk":[3,2],"run":[3,5,4,5],"jump":[5,8],"hurt":[8,6],"death":[9],"skill":[4],"a1":[4,5],"a2":[7,6],"a3":[8,4],"s1":[4,5,7],"s2":[6,7,8],"s3":[7,8,4,5],"ult":[4,7,8,4,5]}};
SPD.neko={a:'assets/sprites/neko_atlas.png',p:'assets/portraits/neko.png',r:3,spa:{"idle":[0,1,2,1],"walk":[9,10,11,10],"run":[12,13,14,13],"jump":[3,4],"hurt":[15,7],"death":[16,17],"skill":[6],"a1":[5,9],"a2":[6,7],"a3":[3,4],"s1":[6,7,5],"s2":[3,4,6],"s3":[3,4,6,7],"ult":[6,7,3,4,6]}};
const SPA={idle:[0,1,2],walk:[3,4],run:[5,6,7],jump:[8,9],atk1:[10,11],atk2:[12,13],skill:[14],hurt:[15,16],death:[17,18]};
const ATS=2,CWs=160,CHs=90,AXs=56,AYs=86,SP={};
const FT=mkC(CWs*ATS,CHs*ATS),FTx=FT.getContext('2d');
for(const id in SPD){const im=new Image(),pi=new Image();pi.src=SPD[id].p;SP[id]={p:pi,a:null,spa:SPD[id].spa};
 im.onload=()=>{const a=mkC(8*CWs*ATS,(SPD[id].r||3)*CHs*ATS),x=a.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(im,0,0,a.width,a.height);SP[id].a=a};im.src=SPD[id].a}
function drawS(c,x,y,fc,s,fl,sc){const A=SP[c.id];if(!A||!A.a)return;if(A.k)return drawK(A,c,x,y,fc,s,fl,sc);const L=(A.spa&&A.spa[s[0]])||SPA[s[0]],i=L[s[1]%L.length],sx=(i%8)*CWs*ATS,sy=((i/8)|0)*CHs*ATS;
 g.save();g.imageSmoothingEnabled=true;g.translate(Math.round(x),Math.round(y));g.scale(fc*(sc||1),sc||1);
 if(fl){FTx.globalCompositeOperation='source-over';FTx.clearRect(0,0,FT.width,FT.height);FTx.drawImage(A.a,sx,sy,FT.width,FT.height,0,0,FT.width,FT.height);FTx.globalCompositeOperation='source-atop';FTx.fillStyle='rgba(255,255,255,.62)';FTx.fillRect(0,0,FT.width,FT.height);g.drawImage(FT,-AXs,-AYs,CWs,CHs)}
 else g.drawImage(A.a,sx,sy,CWs*ATS,CHs*ATS,-AXs,-AYs,CWs,CHs);g.restore()}
/* chọn khung sprite theo trạng thái combat (frame data → animation) */
function sprF(f){const m=f.mv;if(G.ph==='ko'&&G.rw===f.tm&&f.st!=='ko'&&f.st!=='atk'){const A=SP[f.c.id];if(A&&A.k)return['win',(G.t/10)|0]}switch(f.st){
 case'atk':{const n=f.mf,k=f.mn;{const A=SP[f.c.id];if(A&&A.spa&&A.spa[k]){const Ln=A.spa[k].length,tot=m.su+m.ac+m.rc;return[k,Math.min(Ln-1,Math.floor((n-1)/tot*Ln))]}}if(k==='s1'||k==='ult')return['skill',0];
  if(k==='s2'&&m.mvx>=5)return['run',n<m.su?0:2];
  const an=(k==='a1')?'atk1':'atk2';return[an,n<m.su?0:n<m.su+m.ac+(m.rc>>1)?1:0]}
 case'hit':return['hurt',f.hs>7?1:0];case'bk':case'gd':return['hurt',0];case'dg':return['run',2];
 case'ko':return['death',(f.y<GY-2||Math.abs(f.vy)>.5)?0:1]}
 if(f.y<GY-2)return['jump',f.vy<0?0:1];
 if(Math.abs(f.vx)>.3)return[f.vx*f.face>0?'run':'walk',(f.t/5)|0];
 return['idle',[0,1,2,1][(f.t/14|0)%4]]}


/* ================= DATE A LIVE UPDATE: Tohka (2 dạng) + Kurumi + 4 map =================
 Sprite: assets/sprites/*.png, ô 128x128, 8 cột, neo chân (64,120), mặc định nhìn phải (lật bằng scale(-1,1)).
 Thiếu PNG -> placeholder vẽ bằng code (console.warn liệt kê file thiếu). Dữ liệu frame: DAL_SPA (cùng nội dung assets/data/frames.json). */
const DAL_SPA={"idle": [0, 1, 2, 3], "walk": [8, 9, 10, 11, 12, 13], "run": [8, 9, 10, 11, 12, 13], "jump": [16, 17, 18, 19], "a1": [24, 25], "a2": [26, 27], "a3": [28, 29], "s1": [32, 33, 34, 35, 36, 37], "s2": [40, 41, 42, 43, 44, 45], "s3": [48, 49, 50, 51, 52, 53], "ult": [56, 57, 58, 59, 60, 61, 62, 63], "skill": [32], "hurt": [64, 65], "death": [65, 64], "win": [72, 73, 74, 75], "tf": [80, 81, 82, 83, 84, 85]};
const EM=o=>M({su:0,ac:0,rc:0,bx:null,...o}),RM=EM({d:60,kb:[6,-6],hs:26,hsp:7,sh:4});
const CHX={tohka_x:{id:'tohka_x',n:'Tohka · Tối Thượng',role:'Dạng biến hình',col:'#e6b0ff',hp:1080,spd:2,jmp:7.6,tf:2,
 mv:{a1:M({su:4,d:26,rc:8,nx:'a2'}),a2:M({su:4,d:28,rc:9,kb:[2.4,0],bx:[8,-38,32,14],nx:'a3'}),a3:M({su:6,rc:15,d:52,bx:[8,-30,38,18],kb:[5,-5],hs:26,hsp:7,sh:3,mvx:2.4}),
 s1:M({nm:'LIỆT TRẢM · NGUYỆT NHẬN',su:6,ac:24,rc:16,d:34,rehit:4,bx:[0,-56,130,58],kb:[2.5,-4],hs:16,mvx:7.5,hsp:5,sh:3,fin:{d:105,kb:[10,-8],hsp:13,sh:7},cd:66,en:6}),
 s2:gv({nm:'QUANG KIẾM THIÊN CUNG',su:10,ac:26,rc:14,d:36,pn:5,pg:6,stream:1,pr:{vx:12,y:-36,w:76,h:30,life:80,t:'lblade'},kb:[2.5,-1],hs:14,hsp:4,sh:2,cd:100,en:8}),
 s3:M({nm:'THIÊN KIẾM GIÁNG · MƯA TÊN',su:8,ac:26,rc:100,d:27,bx:[-10,-82,88,78],kb:[3,-5],hs:18,hsp:5,sh:4,inv:14,cd:228,en:10,ev:'wing',gw:44}),
 ult:M({nm:'THIÊN CUNG PHÁN QUYẾT',su:10,ac:1,rc:100,d:0,bx:null,ev:'judge'})}}};
const DAL_CH=[{id:'tohka',n:'Tohka Yatogami',role:'Kiếm · biến hình',col:'#b58cff',hp:1060,spd:1.85,jmp:7.3,tf:1,
 mv:{a1:M({su:5,d:24,rc:9,nx:'a2'}),a2:M({su:5,d:27,rc:10,kb:[2.4,0],bx:[8,-38,30,14],nx:'a3'}),a3:M({su:7,rc:17,d:48,bx:[8,-30,36,18],kb:[5,-5],hs:26,hsp:7,sh:3,mvx:2}),
 s1:M({nm:'LƯỚT CHÉM',su:7,ac:5,rc:15,d:58,bx:[0,-46,76,40],kb:[6,-4],hs:24,mvx:6.5,hsp:7,sh:3,cd:70,en:6}),
 s2:M({nm:'QUANG KIẾM',su:20,ac:4,rc:22,d:80,bx:[0,-54,640,50],kb:[7,-5],hs:28,hsp:9,sh:5,cd:150,en:8}),
 s3:M({nm:'CÁNH LINH LỰC',su:14,ac:30,rc:20,d:0,bx:null,cd:210,en:10,ev:'rain',rn:6,rm:EM({d:17,kb:[.4,-1.4],hs:10,hsp:1,sh:1,ub:1})}),
 ult:M({nm:'SANDALPHON',su:12,ac:36,rc:18,d:28,rehit:6,bx:[-10,-64,180,70],kb:[.6,-1.2],hs:20,hsp:2,fin:{d:110,kb:[9,-7],hsp:14,sh:9},mvx:.6}),
 tf:M({nm:'BIẾN HÌNH',su:22,ac:1,rc:22,d:0,bx:null,inv:60,ev:'xf'})}},
{id:'kurumi',n:'Kurumi Tokisaki',role:'Thuần tầm xa · thời gian',col:'#ff3a5c',hp:980,spd:1.8,jmp:7.2,
 mv:{a1:M({su:7,ac:1,rc:14,d:16,bx:null,pr:{vx:12,y:-33,w:22,h:8,life:55,t:'tbul'},kb:[1.5,0],hs:12,hsp:3,sh:1}),
 s1:gv({nm:'ẢO ẢNH · DỊCH CHUYỂN BẮN',su:12,rc:18,d:30,pr:{vx:13,y:-33,w:28,h:10,life:55,t:'tbul'},pn:3,pg:4,kb:[3,-2],hs:16,hsp:4,sh:2,fx:'slow',fxT:120,ev:'kblink',inv:10,cd:70,en:6}),
 s2:M({nm:'TIME BOMB',su:14,ac:1,rc:18,d:0,bx:null,cd:130,en:8,ev:'bomb'}),
 s3:M({nm:'PHÂN THÂN · BAO VÂY',su:12,ac:1,rc:20,d:0,bx:null,cd:200,en:10,ev:'clone'}),
 ult:M({nm:'NIGHTMARE ZONE · HUYẾT NGUYỆT',su:12,ac:1,rc:44,d:0,bx:null,ev:'kult'})}}];
const dalBuff=(c,hp)=>{c.hp=Math.round(c.hp*hp);c.spd=+(c.spd*1.1).toFixed(2);c.jmp=+(c.jmp*1.04).toFixed(2);for(const k in c.mv){const m=c.mv[k];if(!m)continue;if(m.d)m.d=Math.round(m.d*1.3);if(m.cd)m.cd=Math.round(m.cd*.78);if(m.en)m.en=Math.round(m.en*1.5);if(m.rm&&m.rm.d)m.rm.d=Math.round(m.rm.d*1.3);if(m.fin&&m.fin.d)m.fin.d=Math.round(m.fin.d*1.3)}};
dalBuff(DAL_CH[0],1.35);dalBuff(DAL_CH[1],1.4);dalBuff(CHX.tohka_x,1.35);CHX.tohka_x.tfDur=1;
/* TOHKA DMG UP x1.3 (thường + tối thượng) */
for(const c of [DAL_CH[0],CHX.tohka_x])for(const k in c.mv){const m=c.mv[k];if(!m)continue;if(m.d)m.d=Math.round(m.d*1.3);if(m.rm&&m.rm.d)m.rm.d=Math.round(m.rm.d*1.3);if(m.fin&&m.fin.d)m.fin.d=Math.round(m.fin.d*1.3)}
/* ===== SAO 7.4: dạng LINK SS3 — tự biến khi Kirito + Asuna chung đội, có ULTI ĐÔI (nút LINK / phím G) ===== */
{const Z=MV.fr.find(x=>x.name==='SWORD ART ONLINE').chars,Kb=Z[0],Ab=Z[1],sc=(m,k)=>{const o={...m};if(o.d)o.d=Math.round(o.d*k);if(o.fin&&o.fin.d)o.fin={...o.fin,d:Math.round(o.fin.d*k)};return o},
 lkv=nm=>M({nm,dd:2,su:16,ac:56,rc:24,d:14,rehit:4,bx:[-170,-130,420,140],kb:[.5,-1.4],hs:20,hsp:2,mvx:1,ev:'lk_ult',fin:{d:150,kb:[11,-9],hsp:16,sh:12}});
 CHX.kirito_x={...Kb,id:'kirito_x',n:'Kirito · LINK SS3',role:'Dạng LINK · cùng Asuna',tab:'LINK SS3',col:'#ffd24a',spd:+(Kb.spd*1.08).toFixed(2),mv:{...Kb.mv,s1:sc(Kb.mv.s1,1.12),s2:sc(Kb.mv.s2,1.12),
  s3:M({nm:'LINK · DUAL ARC',dd:1,su:9,ac:24,rc:18,d:30,rehit:5,fly:true,bx:[-20,-108,150,116],kb:[.6,-6],hs:18,hsp:3,sh:3,ev:'sao_buff',fin:{d:70,kb:[4,-11],hsp:12,sh:7},cd:190,en:9}),
  ult:sc(Kb.mv.ult,1.12),lk:lkv('ETERNAL LINK · STARBURST')}};
 CHX.asuna_x={...Ab,id:'asuna_x',n:'Asuna · LINK SS3',role:'Dạng LINK · cùng Kirito',tab:'LINK SS3',col:'#ffb0e8',spd:+(Ab.spd*1.08).toFixed(2),mv:{...Ab.mv,s1:sc(Ab.mv.s1,1.12),
  s2:M({nm:'HEALING WIND · LINK',dd:1,su:10,ac:6,rc:18,d:24,bx:[-40,-68,140,68],kb:[2,-3],hs:14,hsp:3,sh:1,ev:'sao_heal',lk:1,cd:200,en:8}),
  s3:sc(Ab.mv.s3,1.12),ult:sc(Ab.mv.ult,1.12),lk:lkv('ETERNAL LINK · STACIA')}}}
MV.reg({name:'DATE A LIVE',chars:DAL_CH,stages:[
{n:'Thành Phố Shido',k:0,sky:['#1a1250','#6a3aa8'],fl:'#2a2358',gl:'#c8b0ff',env:'mote',bl:16,br:624,L:[['pic',.55]],pic:1},
{n:'Khu Dân Cư Tenguu',k:1,sky:['#7fb8ee','#f9d9c0'],fl:'#8a7a98',gl:'#ffe8c8',env:'mote',bl:24,br:616,L:[['pic',.55]],pic:1},
{n:'Trường Raizen',k:2,sky:['#8ecbff','#e8f2ff'],fl:'#b4b0cc',gl:'#ffffff',env:'mote',bl:40,br:600,L:[['pic',.55]],pic:1},
{n:'Bờ Sông Shido',k:3,sky:['#0c0a3c','#3a3aa0'],fl:'#1c1858',gl:'#8ab0ff',env:'mote',bl:32,br:608,L:[['pic',.55]],pic:1}]});


/* --- sprite: nạp PNG thật, thiếu thì placeholder --- */
function phAtlas(col){const c=mkC(1024,1408),x=c.getContext('2d');for(let i=0;i<88;i++){const cx=(i%8)*128+64,cy=((i/8)|0)*128;x.fillStyle=col;x.fillRect(cx-14,cy+44,28,50);x.beginPath();x.arc(cx,cy+32,15,0,7);x.fill();x.fillStyle='#fff9';x.fillRect(cx-14,cy+94,11,24+(i%2)*3);x.fillRect(cx+3,cy+94,11,24-(i%2)*3)}return c}
function phPortrait(col,n){const c=mkC(64,80),x=c.getContext('2d');x.fillStyle=col;x.fillRect(0,0,64,80);x.fillStyle='#000a';x.fillRect(0,50,64,30);x.fillStyle='#fff';x.font='bold 9px monospace';x.textAlign='center';x.fillText('PLACEHOLDER',32,62);x.fillText(n,32,74);c.complete=true;return c}
const DALIMG={"tohka":"assets/sprites/tohka_normal.png","tohka_x":"assets/sprites/tohka_ultimate.png","kurumi":"assets/sprites/kurumi.png"},DALPOR={"tohka":"assets/portraits/tohka.png","tohka_x":"assets/portraits/tohka_x.png","kurumi":"assets/portraits/kurumi.png"};
for(const[id,src,col,nm]of[['tohka','assets/sprites/tohka_normal.png','#b58cff','TOHKA'],['tohka_x','assets/sprites/tohka_ultimate.png','#e6b0ff','TOHKA X'],['kurumi','assets/sprites/kurumi.png','#ff3a5c','KURUMI']]){
 const pp=new Image();pp.src=DALPOR[id];const A=SP[id]={k:1,a:phAtlas(col),p:pp,spa:DAL_SPA},im=new Image();im.onload=()=>{if(im.naturalWidth===1024)A.a=im;else console.warn('Sai kích thước sheet',src)};im.onerror=()=>console.warn('Thiếu asset (đang dùng placeholder):',src);im.src=DALIMG[id]||src}
function drawK(A,c,x,y,fc,s,fl,sc){const L=A.spa[s[0]]||A.spa.idle,i=L[s[1]%L.length],sx=(i%8)*128,sy=(i>>3)*128;g.save();g.imageSmoothingEnabled=false;g.translate(Math.round(x),Math.round(y));g.scale(fc*(sc||1),sc||1);
 if(fl){FTx.globalCompositeOperation='source-over';FTx.clearRect(0,0,FT.width,FT.height);FTx.drawImage(A.a,sx,sy,128,128,0,0,128,128);FTx.globalCompositeOperation='source-atop';FTx.fillStyle='rgba(255,255,255,.62)';FTx.fillRect(0,0,128,128);g.drawImage(FT,0,0,128,128,-44,-82,88,88)}
 else g.drawImage(A.a,sx,sy,128,128,-44,-82,88,88);g.restore()}

/* ================= JUJUTSU KAISEN 5.0: Gojo + Yuji + Megumi (mỗi người 2 dạng) + 4 map ================= */
const JKA={"atlas":{"gojo":"assets/sprites/gojo_atlas.png","yuji":"assets/sprites/yuji_atlas.png","megumi":"assets/sprites/megumi_atlas.png"},"por":{"yuji":"assets/portraits/yuji.png","megumi":"assets/portraits/megumi.png","gojo":"assets/portraits/gojo.png"}};
const JK_SPA={idle:[0,1],walk:[8,9],run:[8,9],jump:[16,17],a1:[24],a2:[25],a3:[24,25],s1:[32,33],s2:[40,41],s3:[48,49],ult:[56,57],skill:[32],hurt:[64,65],death:[65,64],win:[72,73],tf:[56,57]};
const jkMel=su=>({a1:M({su,d:24,rc:9,nx:'a2'}),a2:M({su,d:27,rc:10,kb:[2.4,0],bx:[8,-38,30,14],nx:'a3'}),a3:M({su:su+2,rc:17,d:48,bx:[8,-30,36,18],kb:[5,-5],hs:26,hsp:7,sh:3,mvx:2})});
const jkTf=nm=>M({nm,su:22,ac:1,rc:22,d:0,bx:null,inv:60,ev:'xf'});
const JK_CH=[
{id:'gojo',n:'Satoru Gojo',role:'Vô Hạn · kiểm soát khoảng cách',col:'#9b7bff',hp:1020,spd:1.9,jmp:7.5,mv:{...jkMel(5),
 s1:gv({nm:'THƯƠNG · AO',su:9,rc:16,d:40,pr:{vx:10,y:-34,w:32,h:12,life:70,t:'jk_ao'},kb:[-3.5,-2],hs:20,hsp:5,sh:2,cd:60,en:6}),
 s2:M({nm:'HÁCH · AKA',su:12,ac:4,rc:20,d:72,bx:[0,-50,300,44],kb:[9,-5],hs:26,hsp:9,sh:5,cd:130,en:8}),
 s3:M({nm:'VÔ HẠN',su:10,ac:1,rc:18,d:0,bx:null,cd:190,en:10,ev:'jk',jk:'inf'}),
 ult:M({nm:'VÔ LƯỢNG KHÔNG XỨ',su:14,ac:1,rc:40,d:0,bx:null,ev:'jk',jk:'void'})}},
{id:'yuji',n:'Yuji Itadori',role:'Cận chiến · Hắc Thiểm',col:'#ff5c5c',hp:1060,spd:2,jmp:7.4,mv:{...jkMel(4),
 s1:M({nm:'CẬN CHIẾN LIÊN HOÀN',su:6,ac:16,rc:14,d:14,rehit:4,bx:[0,-44,62,40],kb:[.8,-.6],hs:10,hsp:2,mvx:4,cd:70,en:6,fin:{d:30,kb:[5,-3],hsp:8,sh:3}}),
 s2:gv({nm:'ĐẤM NĂNG LƯỢNG',su:10,rc:16,d:50,pr:{vx:12,y:-34,w:34,h:14,life:60,t:'jk_fist'},kb:[4,-3],hs:22,hsp:6,sh:3,cd:80,en:6}),
 s3:M({nm:'HẮC THIỂM',su:16,ac:3,rc:22,d:104,bx:[6,-40,40,22],kb:[8,-6],hs:30,hsp:12,sh:8,cd:150,en:9}),
 ult:M({nm:'CHUỖI HẮC THIỂM',su:12,ac:34,rc:20,d:24,rehit:6,bx:[-10,-60,110,64],kb:[.6,-1],hs:18,hsp:3,fin:{d:130,kb:[10,-8],hsp:16,sh:10},mvx:1.5})}},
{id:'megumi',n:'Megumi Fushiguro',role:'Thập Chủng Ảnh Pháp · thức thần',col:'#5c8cff',hp:980,spd:1.8,jmp:7.2,mv:{...jkMel(6),
 s1:gv({nm:'NGỌC KHUYỂN',su:10,rc:16,d:62,pr:{vx:9,y:-16,w:46,h:20,life:80,t:'jk_dogs'},kb:[5,-3],hs:22,hsp:6,sh:3,cd:70,en:6}),
 s2:M({nm:'NUE',su:12,ac:1,rc:20,d:0,bx:null,cd:140,en:8,ev:'jk',jk:'nue'}),
 s3:M({nm:'CÓC KHỔNG LỒ',su:10,ac:1,rc:18,d:0,bx:null,cd:190,en:10,ev:'jk',jk:'toad'}),
 ult:M({nm:'CHIMERA SHADOW GARDEN',su:14,ac:1,rc:40,d:0,bx:null,ev:'jk',jk:'garden'})}}];

MV.reg({name:'JUJUTSU KAISEN',chars:JK_CH,stages:[
{n:'Trường Chú Thuật Tokyo',k:0,sky:['#7fb8ee','#e8f2ff'],fl:'#8a8a9a',gl:'#ffffff',env:'mote',bl:40,br:600,L:[['pic',.55]],pic:1},
{n:'Khu Phố Shinjuku',k:1,sky:['#1a1250','#6a3aa8'],fl:'#2a2358',gl:'#ff7ab8',env:'mote',bl:24,br:616,L:[['pic',.55]],pic:1},
{n:'Đền Thờ',k:2,sky:['#1c2a5a','#c07aa0'],fl:'#5a3a48',gl:'#ffd0e0',env:'mote',bl:32,br:608,L:[['pic',.55]],pic:1},
{n:'Thành Phố Ban Đêm',k:3,sky:['#0c0a3c','#3a3aa0'],fl:'#1c1858',gl:'#8ab0ff',env:'mote',bl:32,br:608,L:[['pic',.55]],pic:1}]});


/* ================= TENSURA 6.0: Rimuru + Milim + Veldora + 4 map (sân vẽ bằng code) ================= */
const TS_CH=[
{id:'rimuru',n:'Rimuru Tempest',role:'Thủy · khống chế · làm chậm',col:'#4aa8ff',hp:1030,spd:1.85,jmp:7.3,mv:{...jkMel(5),
 s1:gv({nm:'THỦY ĐAO · 2 LƯỠI',su:9,rc:16,d:30,pr:{vx:13,y:-34,w:40,h:30,life:70,t:'ts_cres'},pn:2,pg:7,kb:[2,-1],hs:16,hsp:4,sh:2,cd:58,en:6}),
 s2:M({nm:'THỰC GIẢ · NUỐT CHỬNG',su:7,ac:8,rc:16,d:52,bx:[0,-50,58,50],mvx:4,kb:[1.5,-3],hs:30,hsp:6,sh:3,fx:'slow',fxT:200,cd:100,en:8}),
 s3:M({nm:'THỦY LONG QUYỂN',su:12,ac:30,rc:22,d:16,rehit:6,bx:[10,-84,230,92],kb:[.9,-1.6],hs:16,hsp:3,mvx:1,fin:{d:62,kb:[8,-6],hsp:12,sh:7},cd:190,en:10}),
 ult:M({nm:'MEGIDDO · TRẬN THỦY TRỤ',su:16,ac:38,rc:22,d:24,rehit:5,bx:[-10,-110,420,124],kb:[.6,-1.6],hs:20,hsp:2,fx:'slow',fxT:240,fin:{d:130,kb:[10,-9],hsp:16,sh:10}})}},
{id:'milim',n:'Milim Nava',role:'Xung phong · áp sát · hất tung',col:'#ff4fb0',hp:1040,spd:2.05,jmp:7.5,mv:{...jkMel(4),
 s1:M({nm:'LONG QUYỀN XUNG KÍCH',su:5,ac:7,rc:14,d:64,bx:[0,-48,72,42],kb:[8,-4],hs:24,mvx:7.5,hsp:7,sh:4,cd:64,en:6}),
 s2:gv({nm:'DRAGON BUSTER',su:13,rc:20,d:60,pr:{vx:14,y:-34,w:70,h:40,life:70,t:'ts_mbuster'},kb:[8,-4],hs:26,hsp:7,sh:5,cd:110,en:8}),
 s3:M({nm:'DRAGON NACHT · GAI HUYẾT',su:10,ac:24,rc:20,d:19,rehit:6,bx:[24,-84,280,84],kb:[.8,-2.4],hs:16,hsp:3,fin:{d:70,kb:[7,-9],hsp:12,sh:7},cd:180,en:10}),
 ult:M({nm:'STAMPEDE · HUYẾT NGUYỆT HỦY DIỆT',su:14,ac:36,rc:20,d:25,rehit:5,bx:[-30,-96,300,112],kb:[.7,-1.6],hs:20,hsp:2,fin:{d:125,kb:[10,-10],hsp:16,sh:10},mvx:1.8})}},
{id:'veldora',n:'Veldora Tempest',role:'Bão · hạng nặng · hất tung',col:'#ffc83a',hp:1120,spd:1.65,jmp:7.1,mv:{...jkMel(6),
 s1:M({nm:'LONG LỰC QUYỀN',su:10,ac:5,rc:18,d:76,bx:[0,-52,70,48],kb:[10,-6],hs:28,mvx:3.5,hsp:9,sh:5,cd:70,en:6}),
 s2:gv({nm:'LỐC XOÁY TRƯỜNG',su:12,rc:20,d:38,pr:{vx:5,y:-34,w:50,h:84,life:95,t:'ts_vtor'},kb:[1.5,-9],hs:26,hsp:6,sh:4,cd:105,en:8}),
 s3:M({nm:'STORM DRAGON · LONG HỎA',su:12,ac:28,rc:22,d:22,rehit:6,bx:[0,-92,210,100],kb:[.8,-1.8],hs:18,hsp:3,mvx:1.2,fin:{d:84,kb:[10,-8],hsp:13,sh:8},cd:190,en:10}),
 ult:M({nm:'HỦY DIỆT LONG LỰC · CỘT LÔI HỎA',su:16,ac:40,rc:22,d:28,rehit:6,bx:[-40,-120,460,134],kb:[.6,-1.8],hs:22,hsp:2,fin:{d:150,kb:[11,-10],hsp:17,sh:11}})}}];
MV.reg({name:'TENSURA',chars:TS_CH,stages:[
{n:'Thành Phố Tempest',sky:['#2a6ad8','#bfe0ff'],fl:'#8a8a98',gl:'#cfe8ff',env:'mote',L:[['pic',.55]],pic:1},
{n:'Vương Quốc Drago',sky:['#4a2a7a','#e0709a'],fl:'#6a4a68',gl:'#ff9ab8',env:'ember',L:[['pic',.55]],pic:1},
{n:'Thành Phố Ma Vương',sky:['#1a0c4a','#5a2ab0'],fl:'#3a2a58',gl:'#c07cff',env:'ember',L:[['pic',.55]],pic:1},
{n:'Thung Lũng Gió',sky:['#4a9af0','#d8f0ff'],fl:'#7a8090',gl:'#e0f4ff',env:'mote',L:[['pic',.55]],pic:1}]});

/* ================= SHIKANOKO 7.0: Noko + Torako + Anko + Meme + Neko + 4 map ================= */
const KS_CH=[
{id:'noko',n:'Noko Shikanoko',role:'Hươu · sáng lập CLB · húc hất tung',col:'#ffc83a',hp:1050,spd:1.95,jmp:7.4,mv:{...jkMel(5),
 s1:M({nm:'HƯƠU HÚC · BẤT KHẢ CẢN',su:5,ac:10,rc:14,d:58,bx:[0,-46,72,44],kb:[9,-4],hs:24,mvx:8,inv:14,hsp:7,sh:4,cd:64,en:6}),
 s2:M({nm:'SỪNG THĂNG THIÊN',su:8,ac:16,rc:18,d:54,bx:[0,-104,64,112],kb:[1.5,-10],hs:28,fly:true,hsp:7,sh:4,cd:92,en:8}),
 s3:M({nm:'ĐÀN HƯƠU PHI NƯỚC ĐẠI',su:11,ac:30,rc:20,d:17,rehit:6,bx:[10,-84,230,92],kb:[.9,-1.6],hs:16,hsp:3,mvx:2.6,fin:{d:66,kb:[8,-6],hsp:12,sh:7},cd:180,en:10}),
 ult:M({nm:'THẦN HƯƠU GIÁNG THẾ',su:16,ac:38,rc:22,d:24,rehit:5,bx:[-10,-110,400,124],kb:[.6,-1.6],hs:20,hsp:2,fin:{d:128,kb:[10,-9],hsp:16,sh:10}})}},
{id:'torako',n:'Anko Koshi',role:'Yandere · dao phi · dịch chuyển',col:'#b27cff',hp:1020,spd:1.9,jmp:7.3,mv:{...jkMel(5),
 s1:gv({nm:'DAO PHI · BA LƯỠI',su:9,ac:1,rc:16,d:22,pr:{vx:14,y:-34,w:46,h:30,life:70,t:'ks_slash'},pn:3,pg:0,kb:[2,-1],hs:16,hsp:4,sh:2,cd:60,en:6}),
 s2:M({nm:'YANDERE · LAO TỚI',su:6,ac:6,rc:14,d:60,bx:[0,-48,60,44],kb:[5,-3],hs:24,tp:true,hsp:7,sh:4,cd:84,en:7}),
 s3:M({nm:'BÓNG ĐEN XOAY CHÉM',su:10,ac:26,rc:20,d:17,rehit:6,inv:14,tp:true,bx:[-70,-84,150,92],kb:[.8,-1.8],hs:16,hsp:3,fin:{d:64,kb:[8,-7],hsp:12,sh:7},cd:180,en:10}),
 ult:M({nm:'YANDERE BÙNG NỔ',su:16,ac:38,rc:22,d:24,rehit:5,bx:[-10,-110,400,124],kb:[.6,-1.6],hs:20,hsp:2,fin:{d:125,kb:[10,-9],hsp:16,sh:10}})}},
{id:'anko',n:'Torako Koshi',role:'Hội trưởng · yanki ẩn · tim thánh nữ',col:'#ff4fa8',hp:1000,spd:1.85,jmp:7.3,mv:{...jkMel(5),
 s1:gv({nm:'TIM THÁNH NỮ LIÊN HOÀN',su:9,ac:1,rc:18,d:14,pr:{vx:7,y:-34,w:30,h:28,life:90,t:'ks_heart'},pn:5,pg:5,stream:true,kb:[.8,-.6],hs:12,hsp:2,sh:1,cd:70,en:6}),
 s2:M({nm:'MẶT NẠ HỘI TRƯỞNG',su:10,ac:6,rc:16,d:30,bx:[0,-50,66,50],kb:[2,-5],hs:26,hsp:6,sh:3,fx:'slow',fxT:150,calm:true,cd:150,en:6}),
 s3:M({nm:'MƯA TIM THÁNH NỮ',su:11,ac:28,rc:20,d:16,rehit:6,bx:[0,-90,260,100],kb:[.7,-1.6],hs:16,hsp:3,fin:{d:62,kb:[8,-7],hsp:12,sh:7},cd:180,en:10}),
 ult:M({nm:'YANKI TRỞ LẠI',su:16,ac:38,rc:22,d:23,rehit:5,bx:[-10,-110,420,124],kb:[.6,-1.6],hs:20,hsp:2,fx:'slow',fxT:200,fin:{d:128,kb:[10,-9],hsp:16,sh:10}})}},
{id:'meme',n:'Meme Bashame',role:'Năm nhất · hạng nặng · lì đòn',col:'#e8cf8a',hp:1120,spd:1.6,jmp:7.0,mv:{...jkMel(6),
 s1:gv({nm:'ONIGIRI KHỔNG LỒ NÉM',su:12,ac:1,rc:20,d:74,pr:{vx:6,y:-30,w:62,h:52,life:110,t:'ks_rice'},kb:[11,-5],hs:30,hsp:8,sh:5,cd:76,en:7}),
 s2:M({nm:'CƠM CUỘN LĂN',su:6,ac:26,rc:18,d:22,rehit:6,inv:20,mvx:4.5,bx:[0,-44,66,46],kb:[3,-3],hs:18,hsp:4,fin:{d:60,kb:[9,-6],hsp:12,sh:6},cd:110,en:8}),
 s3:M({nm:'NÚI CƠM TRÀO',su:12,ac:28,rc:22,d:19,rehit:6,bx:[22,-86,270,88],kb:[.8,-2],hs:16,hsp:3,fin:{d:76,kb:[9,-8],hsp:13,sh:8},cd:190,en:10}),
 ult:M({nm:'TIỆC ONIGIRI KHỔNG LỒ',su:16,ac:40,rc:22,d:27,rehit:6,bx:[-30,-120,440,134],kb:[.6,-1.8],hs:22,hsp:2,fin:{d:145,kb:[11,-10],hsp:17,sh:11}})}},
{id:'neko',n:'Neko Nekoyamada',role:'Phó hội trưởng · cào dồn · vồ',col:'#ff3a7a',hp:1000,spd:2.15,jmp:7.6,mv:{...jkMel(4),
 s1:M({nm:'MÓNG VUỐT BÃO',su:4,ac:12,rc:12,d:12,rehit:3,bx:[0,-48,66,44],kb:[1.2,-1.8],hs:12,hsp:3,mvx:3.5,fin:{d:40,kb:[6,-5],hsp:9,sh:4},cd:60,en:6}),
 s2:gv({nm:'MÈO BÓNG · THU NHỎ',su:4,ac:1,rc:8,shr:300,cd:200,en:10}),
 s3:M({nm:'MÈO PHI BỔ NHÀO',su:8,ac:22,rc:18,d:20,rehit:6,fly:true,bx:[0,-70,80,80],kb:[5,-3],hs:16,hsp:4,fin:{d:56,kb:[8,-6],hsp:12,sh:6},cd:130,en:8}),
 ult:M({nm:'THẦN MÈO PHẪN NỘ',su:15,ac:38,rc:22,d:22,rehit:4,bx:[-10,-110,400,124],kb:[.6,-1.6],hs:18,hsp:2,fin:{d:125,kb:[10,-9],hsp:16,sh:10}})}}];
MV.reg({name:'SHIKANOKO',chars:KS_CH,stages:[
{n:'Cổng Trường Sakura',sky:['#4a9af0','#ffd8ec'],fl:'#a08a90',gl:'#ffd0e8',env:'mote',L:[['pic',.55]],pic:1},
{n:'Lớp Học Hươu',sky:['#c08a4a','#ffe0a8'],fl:'#8a6a48',gl:'#ffd890',env:'mote',L:[['pic',.55]],pic:1},
{n:'Sân Thượng Trường',sky:['#3a8af0','#cfeaff'],fl:'#8a909a',gl:'#e0f4ff',env:'mote',L:[['pic',.55]],pic:1},
{n:'Con Đường Về Nhà',sky:['#4a8ad8','#ffe8c8'],fl:'#7a7a88',gl:'#ffe0b0',env:'mote',L:[['pic',.55]],pic:1}]});

for(const[id,col]of[['gojo','#9b7bff'],['yuji','#ff5c5c'],['megumi','#5c8cff']]){const pp=new Image();pp.src=JKA.por[id];const A=SP[id]={k:1,a:phAtlas(col),p:pp,spa:JK_SPA},im=new Image();im.onload=()=>{A.a=im};im.src=JKA.atlas[id]}

const BIO={
noko:['Noko Shikanoko, cô gái mọc sừng hươu, người sáng lập Câu lạc bộ Hươu và là bạn thân kiêm bạn cùng lớp của Torako.','Hồn nhiên, hay gây rối, làm Torako phát điên gần như mọi lúc.','Trong game: tốc chiến — húc bất khả cản, sừng thăng thiên hất tung, đàn hươu phi nước đại và ulti Thần Hươu.'],
torako:['Anko Koshi, em gái kém Torako hai tuổi, học sinh năm nhất trường Hino Minami và thành viên Câu lạc bộ Hươu. Tóc tím dài, mê chị đến mức yandere.','Hay nổi cơn tối tăm khi ai thân thiết với chị mình, giỏi dùng vũ khí và công nghệ.','Trong game: sát thủ — dao phi ba lưỡi, lao tới dịch chuyển, bóng đen xoay chém và ulti Yandere bùng nổ.'],
anko:['Torako Koshi, 17 tuổi, hội trưởng hội học sinh và học sinh gương mẫu của trường Hino Minami, thật ra giấu quá khứ yanki. Tóc vàng dài ngả cam ở đuôi.','Luôn cố giữ hình ảnh thánh nữ, nhưng bị Noko lôi vào làm hội trưởng Câu lạc bộ Hươu.','Trong game: tim thánh nữ bắn dồn, mặt nạ hội trưởng làm chậm kèm tăng sức, mưa tim và ulti Yanki trở lại.'],
meme:['Meme Bashame, học sinh năm nhất trường Hino Minami, thành viên Câu lạc bộ Hươu và là một trong số ít người biết quá khứ yanki của Torako.','Trong game: hạng nặng — onigiri khổng lồ, cơm cuộn lăn bất khả cản, núi cơm tràn và ulti tiệc onigiri.'],
neko:['Neko Nekoyamada, học sinh năm ba, phó hội trưởng hội học sinh, đứng thứ hai toàn trường sau Torako.','Muốn lên làm hội trưởng và thành nữ thần của trường, nên luôn tìm cách moi bí mật của Torako, nhưng lần nào cũng hỏng.','Trong game: nhanh nhất — móng vuốt bão, thu nhỏ tăng tốc, vồ từ trên cao và ulti thần mèo phẫn nộ.'],
rimuru:['Rimuru Tempest, vốn là một người đàn ông bình thường tái sinh thành slime ở thế giới khác. Nhờ kỹ năng Thực Giả (Predator) và Đại Hiền Giả, cậu thu nạp mọi thứ và lập nên quốc gia Tempest — rồi trở thành Ma Vương.','Hiền lành, thực dụng, rất coi trọng đồng đội; có thể đổi giữa dạng slime và dạng người tóc xanh.','Trong game: khống chế — 2 lưỡi đao nước, Thực Giả nuốt chửng làm chậm, Thủy Long quét ngang và ulti Megiddo với trận ma pháp cùng các cột nước.'],
milim:['Milim Nava, Ma Vương cổ đại Destroyer — một trong những sinh vật mạnh nhất thế giới. Ngoài vẻ ngoài trẻ con là sức mạnh hủy diệt đủ san phẳng cả quốc gia.','Tính cách trẻ con, hiếu thắng, nhưng rất trung thành với bạn bè — nhất là Rimuru.','Trong game: xung phong áp sát — Long Quyền lao tới, Dragon Buster khổng lồ, Dragon Nacht trồi gai huyết hất tung và ulti Stampede.'],
veldora:['Veldora Tempest, Long Vương Bão Tố — một trong bốn Long Chủng, từng bị phong ấn 300 năm trước khi kết nghĩa với Rimuru.','Kiêu ngạo, hay cười lớn, thích truyện tranh, nhưng một khi nghiêm túc thì sức mạnh hỗn loạn của bão và sét là thiên tai thật sự.','Trong game: máu trâu, đấm cực mạnh, Lốc Xoáy hất tung, Storm Dragon bằng rồng lửa vàng và ulti cột lôi hỏa.'],
xiaoshi:['Chủ tiệm ảnh Time Photo Studio cùng Lu Guang. Chỉ cần chạm vào một tấm ảnh là cậu có thể “xuyên ảnh” — quay lại đúng khoảnh khắc đó, sống lại 12 giờ để hoàn thành yêu cầu của khách.','Nóng nảy, nhiều cảm xúc nhưng rất dễ đồng cảm với người khác, và chính điều đó khiến cậu liều mình lao vào ký ức của khách.','Trong game: chụp ảnh khóa mục tiêu, bước ảnh né đòn, ulti Điểm Nút Thời Gian.'],
luguang:['Cộng sự của Xiaoshi. Khi Xiaoshi ở trong ảnh, Lu Guang đứng ngoài quan sát và chỉ đường từng bước.','Điềm tĩnh, quan sát tỉ mỉ, luôn tính trước nhiều nước đi và đặt ra “luật chơi” để cả hai không bị cuốn sâu vào ký ức.','Trong game: lối đánh chắc, giữ nhịp trận.'],
qiaoling:['Gương mặt thân thuộc quanh tiệm ảnh Time. Nhanh nhẹn, thẳng tính, hay là người kéo mọi người về thực tại.','Trong game: lối đánh cân bằng, thiên về phản đòn đúng lúc.'],
tianchen:['Nhân vật xuất hiện ở phần 2 của Link Click, gắn với những bí mật của quá khứ.','Trong game: kiểu “Điều khiển” — đánh dấu đối thủ rồi đảo hướng di chuyển của họ.'],
tianxi:['Nhân vật xuất hiện ở phần 2 của Link Click, liên quan trực tiếp đến thế giới ký ức.','Trong game: kiểu “Xâm nhập ký ức” — can thiệp và khóa kỹ năng đối thủ.'],
doraemon:['Chú mèo máy đến từ thế kỷ 22, được cháu chắt Sewashi gửi về quá khứ để giúp Nobita đổi vận.','Trong chiếc túi thần kỳ trước bụng là vô số bảo bối: Cửa thần kỳ, Chong chóng tre, Máy thời gian… Mê bánh rán dorayaki, sợ chuột.','Trong game: mỗi lần mở Túi Thần Kỳ sẽ ra NGẪU NHIÊN 1 trong 4 bảo bối (xem các dạng ở tab chiêu 3).'],
nobita:['Cậu học sinh lớp 5 học dở, hậu đậu, hay khóc nhè nhưng tốt bụng và dám hy sinh vì bạn bè.','Sở trường: bắn súng thiện xạ, ngủ cực nhanh, ngoắc ngoéo siêu hạng — lúc cần thì cực kỳ đáng tin.','Trong game: tầm xa, né rồi xả đạn, ulti triệu hồi Doraemon ra giúp.'],
kirito:['Kirigaya Kazuto, “Kiếm sĩ áo đen” của Sword Art Online. Beta tester, thường chiến đấu solo và sở hữu kỹ năng độc nhất Dual Blades — song kiếm.','Sống sót qua trò chơi tử thần SAO rồi tiếp tục bảo vệ mọi người ở những thế giới ảo khác.','Trong game: Star Slash, Phantom Dash, Vertical Arc và ulti Infinite Sword. Cùng đội với Asuna sẽ tự biến sang dạng LINK SS3 (cánh vàng, tăng tốc, đòn mạnh hơn, Dual Arc buff cả đội) và mở nút ULTI ĐÔI: Eternal Link · Starburst.'],
asuna:['Yuuki Asuna, “Tia Chớp” (Flash) — phó chỉ huy Hiệp sĩ Huyết Minh, dùng kiếm rapier với tốc độ gần như không ai theo kịp. Nấu ăn rất giỏi và là bạn đồng hành thân thiết nhất của Kirito.','Trong game: Sacred Slash, Healing Wind hồi máu, Holy Lance xuyên thẳng và ulti Stacia. Cùng đội với Kirito sẽ tự biến sang dạng LINK SS3 (cánh thiên thần, hồi máu mạnh hơn kèm buff) và mở nút ULTI ĐÔI: Eternal Link · Stacia.'],
tohka:['Yatogami Tohka, Tinh Linh “Princess” trong Date A Live. Thiên sứ Sandalphon cùng thanh kiếm cuối cùng Halvanhelev.','Ngây thơ, hồn nhiên, mê bánh mì kinako, từng nghĩ cả thế giới đều muốn giết mình cho đến khi gặp Shido.','Trong game: có thanh biến hình riêng → DẠNG TỐI THƯỢNG (khoảng 15 giây, mỗi lần biến đều hồi đầy máu). Xem cả 2 dạng ở nút “THƯỜNG / TỐI THƯỢNG”.'],
kurumi:['Tokisaki Kurumi, Tinh Linh “Nightmare” — nguy hiểm bậc nhất trong Date A Live. Thiên sứ Zafkiel điều khiển thời gian; mắt trái là một chiếc đồng hồ.','Lịch thiệp, ranh mãnh, luôn có mục đích riêng sau nụ cười.','Trong game: thuần tầm xa — đạn, bom hẹn giờ, phân thân, vùng thời gian. Các đòn đều là entity có cảnh báo.'],
gojo:['Gojo Satoru, chú thuật sư mạnh nhất, giáo viên Trường Chú Thuật Tokyo. Sở hữu Lục Nhãn và thuật thức Vô Hạn: không ai chạm được vào anh nếu anh không muốn.','Hay đùa, tự tin tuyệt đối nhưng rất coi trọng học trò.','Trong game: Thương (Ao), Hách (Aka), Vô Hạn, và Lãnh địa Vô Lượng Không Xứ.'],
yuji:['Itadori Yuji, học sinh Trường Chú Thuật Tokyo, thể chất siêu phàm và là vật chủ của Ryomen Sukuna.','Chiến đấu cận thân thuần túy; mỗi đòn Hắc Thiểm (Black Flash) trúng đúng khoảnh khắc sẽ khuếch đại chú lực rất mạnh.','Trong game: cận chiến liên hoàn, đấm năng lượng, Hắc Thiểm và chuỗi Hắc Thiểm.'],
megumi:['Fushiguro Megumi, sử dụng Thập Chủng Ảnh Pháp — triệu hồi thức thần từ chính cái bóng của mình.','Lạnh lùng bên ngoài nhưng luôn chọn cứu những người mà cậu cho là đáng cứu.','Trong game: Ngọc Khuyển, Nue, Cóc Thần và lãnh địa Chimera Shadow Garden.']};
