'use strict';
/* Part three: where every plate sits, and the scenes that need a camera of their own. */
Object.assign(PAL,Object.fromEntries(Object.entries({
  dusk3:['#150D09','#DDB27C'],nile3:['#171009','#E2C48F'],pap:['#24150A','#E0C08A'],judge:['#1B0F08','#E3BF8B'],ceil:['#0B0F18','#A9AEB6'],zpap:['#1B232B','#E5DDC6'],sph:['#0A0F1A','#B9B9AE'],
  philk:['#141109','#E8DDBE'],seab:['#050A10','#8DA6B4'],isisk:['#160E16','#D8C7C0'],moonr:['#070B10','#AEBAC0'],map3:['#1A1A10','#E7DEC0'],typ:['#120506','#D19A86'],
  veil3:['#0A0B16','#C9C2D4'],lake:['#05080F','#7F93A8'],cave:['#0A0604','#E3A55E'],sunny3:['#2A0E02','#FFCF6B'],bull3:['#100806','#A06E50'],
  pyth:['#0D0C0A','#CDBB98'],forge3:['#120805','#E0A06A'],drown:['#040A0D','#86A3A6'],emb:['#140703','#DD8C50'],rose3:['#1D0B0D','#E6C9B9'],pale3:['#1A1813','#E6DFCF'],seal3:['#0E1A12','#C9D6B8'],
  desert:['#1E1109','#E8C08E'],witch3:['#08070C','#A79FB0'],levi3:['#0C0708','#D7B9A4'],hang:['#070812','#9FA6BC'],
  shop:['#17100A','#DCC39B'],lab:['#110B07','#E2B67C'],em3:['#0B1A12','#C4D8BC'],cleo:['#191511','#E6DCC6'],mute:['#1A1612','#E4D9C3'],garden3:['#0E0D0B','#CBB892'],rosec:['#1B1512','#E9DDCB']
}).map(([k,v])=>[k,v.map(hex)])));

/* plain plates ------------------------------------------------------------------------------------------------ */
L('three','pyrs',-1.2,3.0,{i:1.2,pal:PAL.dusk3,con:1.25,cam:[[-1.2,.45,.2,1.06],[3,.6,.9,1.2]]});
L('khem','luxor',-.5,3.35,{i:.9,pal:PAL.nile3,con:1.2,cam:[[-.5,.35,.2,1.02],[3.3,.68,.8,1.22]]});
L('khem','luxint',2.75,4.5,{i:.6,pal:PAL.nile3,con:1.2,cam:[[3,.4,.4,1.04],[4.7,.6,.6,1.14]]});
L('khem','hunefer',3.95,7.55,{i:.6,pal:PAL.judge,con:1.15,cam:[[4.3,.2,.6,1.2],[6,.5,.7,1.16],[7.5,.7,.6,1.1]]});
L('khem','dendfac',14.45,17.8,{i:.55,pal:PAL.dusk3,con:1.2,cam:[[14.8,.5,.4,1.02],[17.8,.5,.75,1.3]]});
L('sky','dendzod',-.5,4.7,{i:.8,pal:PAL.ceil,con:1.3,cam:[[-.5,.5,.3,1.0],[2,.45,.44,1.06],[4.6,.41,.46,1.7]]});
L('sky','zman',19.1,20.6,{i:.45,o:.45,pal:PAL.zpap,f:[.04,.02,.04,.02],at:.72,cam:[[19.1,.5,.2,.62],[21,.5,.5,.64]],m:[[19.1,.5,.1,1.0],[21,.5,.5,1.0]]});
L('pieces','philae',-.5,4.75,{i:.8,o:.5,pal:PAL.philk,con:1.15,cam:[[-.5,.4,.3,1.02],[4.7,.62,.6,1.2]]});
L('pieces','calm',10.35,11.8,{i:.6,pal:PAL.seab,cam:[[10.3,.5,.4,1.0],[12,.5,.7,1.04]]});
L('pieces','nightsea',11.35,12.75,{i:.5,pal:PAL.seab,cam:[[11.6,.5,.2,1.0],[13.1,.5,.6,1.04]]});
L('pieces','isis',12.3,13.95,{i:.5,o:.4,pal:PAL.isisk,at:.72,f:[.08,.02,.08,.02],cam:[[12.3,.5,.1,.42],[13.9,.5,.4,.42]],m:[[12.3,.5,.1,1.0],[13.9,.5,.4,1.0]]});
L('pieces','moon',13.5,15.4,{i:.5,pal:PAL.moonr,con:1.3,cam:[[13.9,.5,.45,1.2],[15.3,.5,.5,1.35]]});
L('pieces','nilemap',14.95,23.9,{i:.6,pal:PAL.map3,con:1.2,fn:'nile'});
L('pieces','typhon',23.3,25.6,{i:.6,pal:PAL.typ,cam:[[23.3,.5,.16,1.0],[25.9,.5,.5,1.03]]});
L('pieces','hunefer',31.35,34.4,{i:.6,pal:PAL.judge,con:1.15,cam:[[31.8,.82,.55,1.25],[34.4,.86,.7,1.4]]});
L('pieces','carc4',34.05,37.1,{i:.7,pal:PAL.cave,cam:[[34,.5,.15,1.0],[37,.5,.6,1.05]]});
L('veil','isis',-.5,2.1,{i:.8,o:.4,pal:PAL.veil3,at:.72,f:[.08,.02,.08,.02],cam:[[-.5,.5,.04,.46],[2.1,.5,.5,.46]],m:[[-.5,.5,.04,1.0],[2.1,.5,.5,1.0]]});
L('veil','philint',1.65,3.4,{i:.6,pal:PAL.lake,con:1.2,cam:[[2,.3,.6,1.2],[3.7,.6,.62,1.3]]});
L('veil','carc14',2.9,6.1,{i:.55,pal:PAL.cave,con:1.15,cam:[[3.4,.4,.2,1.04],[6.1,.55,.8,1.14]]});
L('veil','carc3',18.1,21.85,{i:.7,pal:PAL.cave,con:1.15,cam:[[18.1,.5,.8,1.04],[21.8,.5,.15,1.0]]});
L('veil','tauroc',21.5,36.0,{i:.7,pal:PAL.bull3,con:1.15,cam:[[21.5,.5,.08,1.0],[23.2,.5,.2,1.0],[32.5,.5,.45,1.0],[35.9,.5,.85,1.0]]});
L('veil','pythag',35.6,39.4,{i:.6,pal:PAL.pyth,con:1.2,cam:[[35.6,.3,.5,1.3],[39.4,.4,.5,1.1]]});
L('silence','pythag',-1.5,2.3,{i:0,pal:PAL.pyth,con:1.2,cam:[[-1.5,.38,.5,1.12],[2.5,.65,.5,1.04]]});
L('silence','pillar',1.75,3.4,{i:.45,pal:PAL.pyth,cam:[[2.2,.5,.2,1.0],[3.7,.5,.5,1.03]]});
L('silence','scribe',2.95,5.5,{i:.5,pal:PAL.pyth,con:1.15,cam:[[3.3,.5,.2,1.0],[5.8,.5,.75,1.03]]});
L('silence','forge',5.05,7.05,{i:.55,pal:PAL.forge3,cam:[[5.4,.45,.6,1.1],[7,.62,.7,1.3]]});
L('silence','anima',13.1,16.5,{i:.55,pal:PAL.sph,con:1.15,cam:[[13.5,.5,.2,1.0],[16.5,.5,.75,1.04]]});
L('silence','star',21.35,23.6,{i:.5,pal:PAL.hang,cam:[[21.8,.5,.15,1.0],[23.6,.5,.4,1.02]]});
L('silence','sea',29.4,31.05,{i:.6,pal:PAL.drown,cam:[[29.4,.5,.2,1.0],[31,.5,.75,1.02]]});
L('silence','carc6',30.35,31.95,{i:.5,pal:PAL.emb,con:1.2,cam:[[30.7,.5,.3,1.0],[32.2,.5,.6,1.04]]});
L('silence','sumbon',31.5,35.2,{i:.5,pal:PAL.rose3,cam:[[31.8,.5,.3,1.02],[35.2,.5,.6,1.1]]});
L('signs','fludd',-.5,4.6,{i:.8,o:.5,pal:PAL.pale3,con:1.15,cam:[[-.5,.5,.3,1.02],[4.6,.5,.65,1.24]]});
L('signs','seal',9.5,18.4,{i:.5,o:.4,pal:PAL.seal3,fn:'seal'});
L('goat','scape',-.5,4.5,{i:.8,pal:PAL.desert,con:1.2,cam:[[-.5,.4,.3,1.02],[4.5,.55,.7,1.16]]});
L('goat','azazel',3.95,6.25,{i:.5,pal:PAL.desert,cam:[[3.9,.5,.1,1.0],[6.2,.5,.6,1.03]]});
L('goat','witch',5.85,8.0,{i:.5,pal:PAL.witch3,con:1.2,cam:[[5.4,.5,.12,1.0],[8,.5,.55,1.03]]});
L('goat','levi',7.65,18.5,{i:.6,pal:PAL.levi3,con:1.2,f:[.05,.02,.05,.02],fn:'levi'});
L('goat','witch',18.1,19.9,{i:.6,pal:PAL.witch3,con:1.2,cam:[[18.1,.5,.5,1.0],[19.9,.5,.2,1.03]]});
L('goat','prison',23.95,28.3,{i:.6,pal:PAL.cave,con:1.2,cam:[[23.9,.4,.2,1.04],[28.3,.6,.8,1.2]]});
L('work','alchem',-.5,2.15,{i:.8,pal:PAL.shop,con:1.15,cam:[[-.5,.3,.4,1.04],[2.3,.75,.4,1.24]]});
L('work','khunlab',1.65,4.4,{i:.5,pal:PAL.lab,con:1.2,cam:[[2,.5,.45,1.0],[4.6,.5,.62,1.1]]});
L('work','emerald',3.95,6.0,{i:.5,pal:PAL.em3,cam:[[4.2,.5,.2,1.0],[6,.5,.5,1.1]]});
L('work','chryso',18.95,20.6,{i:.5,o:.4,pal:PAL.cleo,con:1.2,at:.7,f:[.04,.04,.04,.04],cam:[[18.9,.5,.5,.42],[20.6,.5,.5,.44]],m:[[18.9,.5,.5,.5],[20.6,.5,.5,.5]]});
L('work','ataegg',20.2,21.75,{i:.5,pal:PAL.cleo,cam:[[20.4,.4,.4,1.02],[21.9,.6,.6,1.1]]});
L('work','mutus',21.3,22.75,{i:.45,pal:PAL.mute,con:1.2,at:.7,f:[.04,.03,.04,.03],cam:[[21.3,.5,.1,.44],[22.7,.5,.6,.44]],m:[[21.3,.5,.3,1.0],[22.7,.5,.5,1.0]]});
L('work','ata10',22.35,24.0,{i:.5,pal:PAL.emb,cam:[[22.6,.5,.4,1.04],[24,.5,.6,1.1]]});
L('work','khunlab',23.65,24.95,{i:.5,pal:PAL.emb,con:1.3,cam:[[23.6,.5,.4,1.3],[25.2,.5,.5,1.0]]});
L('work','serp',24.5,27.4,{i:.5,pal:PAL.garden3,cam:[[24.8,.5,.2,1.0],[27.5,.5,.7,1.04]]});
L('work','rosetem',26.8,32.2,{i:.5,o:.5,pal:PAL.rosec,con:1.2,cam:[[27.1,.5,.2,1.0],[30,.5,.5,1.0],[32.2,.5,.7,1.1]]});

[['three',-.9,'#E5DECE'],['three',.1,'#150D09'],['khem',7.2,'#24150A'],['khem',7.8,'#E0C08A'],['khem',14.7,'#E0C08A'],['khem',15.3,'#150D09'],['sky',0,'#0B0F18'],['sky',4.2,'#0B0F18'],['sky',4.7,'#E5DDC6'],['sky',20.1,'#E5DDC6'],['sky',20.6,'#0A0F1A'],['sky',30.8,'#0A0F1A'],['sky',31.6,'#E5DDC6'],['sky',40.8,'#E5DDC6'],
 ['pieces',.1,'#E8DDBE'],['pieces',4.3,'#E8DDBE'],['pieces',4.7,'#0A0605'],['pieces',15,'#0A0605'],['pieces',15.5,'#E7DEC0'],['pieces',23.4,'#E7DEC0'],['pieces',23.9,'#08060C'],['veil',0,'#0A0B16'],['silence',6.8,'#0D0C0A'],['silence',7.2,'#E6DFCF'],['silence',13.1,'#E6DFCF'],['silence',13.6,'#0A0F1A'],['silence',16,'#0A0F1A'],['silence',16.5,'#E6DFCF'],['silence',21.3,'#E6DFCF'],['silence',21.8,'#070812'],['silence',34,'#1D0B0D'],
 ['signs',.1,'#E6DFCF'],['signs',9.5,'#E6DFCF'],['signs',10,'#0E1A12'],['signs',17.3,'#0E1A12'],['goat',0,'#1E1109'],['goat',7.6,'#0C0708'],['goat',19.5,'#070812'],['work',0,'#17100A'],['work',18.9,'#17100A'],['work',19.3,'#E6DCC6'],['work',22.3,'#E4D9C3'],['work',22.7,'#140703'],['work',26.7,'#0E0D0B'],['work',27.2,'#E9DDCB'],['work',31.7,'#E5DECE']
].forEach(([c,s,h])=>BG.push({c,s,h:hex(h)}));
PALE2.push(['khem',7.5,14.9],['sky',4.5,20.3],['sky',31.5,41],['pieces',-.2,4.5],['pieces',15.3,23.6],['silence',7,13.3],['silence',16.3,21.5],['signs',-.2,9.7],['work',19.2,22.5],['work',27.1,99]);

/* a plate that covers the window, by hand */
const full=(x,z=1,fx=.5,fy=.5)=>{const k=Math.max(E.W/x.w,E.H/x.h)*z,w=x.w*k,h=x.h*k;return[cl(E.W/2-fx*w,E.W-w,0),cl(E.H/2-fy*h,E.H-h,0),w,h]};
/* a plate of a given height, centred on a point */
const tall=(x,cx,cy,h)=>{const w=h*x.w/x.h;return[cx-w/2,cy-h/2,w,h]};

/* the procession of the books ---------------------------------------------------------------------------------- */
const PC={q:-9,i:-1};
function procPaint(s,X){const W=E.W,H=E.H,sm=E.small,q=PC.q=(s-7.8)/1.04-.1,[i,j,t]=hop(q,PROC.length,.35),e=ss(-1.2,-.1,q),at=mix(i-mix(1.6,0,e),j,t),h=H*(sm?.56:.86),gap=sm?W*.78:H*.62,fx=sm?W*.5:W*.69,base=H*(sm?.64:.955);
  if(X>=1)E.paper(PAL.pap[1],1);else veil(PAL.pap[1],X);
  E.wash([-60,base+6,W+120,H],PAL.pap[0].map((v,k)=>mix(v,PAL.pap[1][k],.62)),X*.55,14);
  PROC.forEach((p,k)=>{const x=E.tex(p[4]);if(!x)return;const d=k-at;if(Math.abs(d)>2.4)return;const on=1-ss(.15,.8,Math.abs(d)),fh=h*.97,bob=E.quiet?0:Math.abs(Math.sin((at-k)*9))*H*.008*(Math.abs(t-.5)<.5&&t>0&&t<1?1:0),r=tall(x,fx+d*gap,base-fh/2-bob,fh);E.plate(x,r,{ink:PAL.pap[0],paper:PAL.pap[1],a:X*mix(.3,1,on),r:1,k:1.15,mode:1,seed:k})});
  PC.i=q<-.4?-1:cl(Math.round(at),0,PROC.length-1)}
L('khem',null,7.15,15.0,{paint:procPaint,need:['proc1','proc2','proc3','proc4','proc5','proc6'],i:.6,pal:PAL.pap,solid:1});

/* Dürer's wheel of the sky: the middle of it is at the middle of the plate, and the ring is at .3808 of its width ------ */
const ZA=[-86,-110,-150.5,-170,-192.3,-237,-274.5,-296,-334.5,-359.2,-378.3,-408],zang=i=>{const n=Math.round(i);return ZA[((n%12)+12)%12]-360*Math.floor(n/12)},zmid=k=>{const a=Math.floor(k);return mix(zang(a),zang(a+1),k-a)};
const ZW={rot:0,d:0,till:0,cx:0,cy:0,R:1,q:-9,i:-1,a:0,held:0},AG={q:-9,cx:0,cy:0,R:1,k:0};
function wheelPaint(x,cx,cy,R,deg,X,a=1){const w=R/.3808;E.plate(x,[cx-w/2,cy-w/2,w,w],{ink:PAL.zpap[0],paper:PAL.zpap[1],a:a*X,r:1,k:1.15,mode:1,rot:deg*Math.PI/180})}
function zodPaint(s,X){const x=E.tex('zwheel'),W=E.W,H=E.H,sm=E.small;if(X>=1)E.paper(PAL.zpap[1],1);else veil(PAL.zpap[1],X);if(!x)return;
  const q=ZW.q=(s-4.7)/1.07-.25,[i,j,t]=hop(q,12,.5),ent=ss(-1.1,0,q),out=ss(11.6,12.3,q),e=ent*(1-out),dt=Math.min(.1,E.t-(ZW.t||E.t));ZW.t=E.t;if(!ZW.held&&E.t>ZW.till)ZW.d*=Math.exp(-dt*3);
  const th=mix(zang(i),zang(j),t);ZW.rot=90-th+ZW.d;ZW.R=sm?lmix(W*.36,H*.46,e):lmix(H*.335,H*.82,e);ZW.cx=sm?W*.5:W*.68;ZW.cy=sm?mix(H*.34,H*.4-ZW.R,e):mix(H*.5,H*.55-ZW.R,e);
  let b=0,bd=999;ZA.forEach((a,k)=>{const d=Math.abs(((a+ZW.rot-90)%360+540)%360-180);if(d<bd){bd=d;b=k}});ZW.i=q<-.45||q>11.75?-1:b;ZW.all=q>=11.75;
  wheelPaint(x,ZW.cx,ZW.cy,ZW.R,ZW.rot,X)}
L('sky',null,4.2,19.65,{paint:zodPaint,need:['zwheel'],i:.6,pal:PAL.zpap,solid:1});
function agePaint(s,X){const x=E.tex('zwheel'),W=E.W,H=E.H,sm=E.small;if(X>=1)E.paper(PAL.zpap[1],1);else veil(PAL.zpap[1],X);if(!x)return;
  const q=AG.q=(s-32.1)/1.14-.12,[i,j,t]=hop(q,AGES.length,.45),ent=ss(-1.2,0,q),out=ss(4.7,5.6,q),e=ent*(1-out),K=[1.1,1,0,-1,-2],k=mix(K[i],K[j],t);AG.k=k;const deg=90-zmid(k)+(out?out*out*360:0);
  AG.R=sm?lmix(W*.4,H*.46,e):lmix(H*.34,H*.82,e);AG.cx=sm?W*.5:W*.68;AG.cy=sm?mix(H*.34,H*.4-AG.R,e):mix(H*.5,H*.55-AG.R,e);wheelPaint(x,AG.cx,AG.cy,AG.R,deg,X)}
L('sky',null,31.15,41.6,{paint:agePaint,need:['zwheel'],i:.6,pal:PAL.zpap,solid:1});

/* up through the seven spheres */
const SPH={q:-9,k:1,cx:0,cy:0,i:-1},SR=i=>.17+i*.105;
function spherePaint(s,X){const x=E.tex('ptolem'),W=E.W,H=E.H,sm=E.small;veil(hex('#0A0F1A'),X);if(!x)return;const q=SPH.q=(s-22)/1.07-.2,[i,j,t]=hop(q,7,.45),m=Math.min(W*(sm?.95:1.2),H),e=ss(-1.6,-.2,q),out=ss(6.6,7.3,q),want=k=>(sm?.3:.37)/SR(k);
  const k=SPH.k=m*lmix(lmix(1.02,lmix(want(i),want(j),t),e),sm?.5:.56,out);SPH.cx=sm?W*.5:W*mix(.5,.68,e);SPH.cy=sm?H*.33:H*mix(.5,.5,e);SPH.i=q<-.4||q>6.75?-1:cl(Math.round(mix(i,j,t)),0,6);SPH.o=X;
  const w=k*1.95,h=w*x.h/x.w;E.plate(x,[SPH.cx-.498*w,SPH.cy-.498*h,w,h],{ink:PAL.sph[0],paper:PAL.sph[1],a:X*mix(.95,.42,e),r:1,k:1.15,f:[.05,.05,.05,.05]})}
L('sky',null,20.1,31.6,{paint:spherePaint,need:['ptolem'],i:.5,pal:PAL.sph,solid:1});

/* dark grounds for the drawn scenes: the box, the eye, the star of Venus, the star turned over */
const dark=(c,h,a,b,o={})=>{const p=[hex(h),hex(o.paper||'#D9CDB8')];L(c,null,a,b,{paint:(s,X)=>veil(p[0],X),i:.5,o:o.o==null?.5:o.o,pal:p,solid:1})};
dark('pieces','#0A0605',4.35,10.8);dark('pieces','#08060C',25.1,32.0);dark('silence','#070812',23.15,29.85);
const light=(c,h,a,b)=>{const p=[hex('#1A1813'),hex(h)];L(c,null,a,b,{paint:(s,X)=>X>=1?E.paper(p[1],1):veil(p[1],X),i:.5,o:.5,pal:p,solid:1})};
light('silence','#E6DFCF',6.65,13.6);light('silence','#E6DFCF',16.05,21.8);light('signs','#E6DFCF',4.2,10.0);

/* along the Nile: the river as points on Ortelius's map, sea to south */
const NP=NPATH,NLE={q:-9,X:0,Y:0,w:1,h:1};
CAM.nile=(l,s,x)=>{const W=E.W,H=E.H,sm=E.small,q=NLE.q=(s-15.4)/.5-.4,p=cl(q,0,13),i=Math.min(12,Math.floor(p)),t=p-i,a=NP[i],b=NP[i+1],e=ss(-1.2,.4,q)*(1-ss(13.6,14.8,q)),w0=Math.max(W,H*x.w/x.h),w=lmix(w0,w0*(sm?2.6:2.1),e),h=w*x.h/x.w,[fx,fy]=spot(),cx=mix(.5,mix(a[0],b[0],t),e),cy=mix(.5,mix(a[1],b[1],t),e),X=cl(mix(W*.5,fx,e)-cx*w,W-w,0),Y=cl(mix(H*.5,fy,e)-cy*h,H-h,0);Object.assign(NLE,{X,Y,w,h});return[X,Y,w,h]};

/* into the dark, with a torch --------------------------------------------------------------------------------- */
const DS={q:-9,i:-1,x:0,y:0,tx:0,ty:0,user:0,t:0};
function descPaint(s,X){const W=E.W,H=E.H,sm=E.small,N=DESC.length,q=DS.q=(s-5.9)/1.85-.12,[i,j,t]=hop(q,N,.72),dt=Math.min(.1,E.t-DS.t);DS.t=E.t;veil(hex('#050302'),X);
  if(!DS.user){DS.tx=W*(sm?.5:.66)+Math.sin(E.t*.5)*W*(sm?.2:.16);DS.ty=H*(sm?.3:.42)+Math.sin(E.t*.83)*H*.14}const k=1-Math.exp(-dt*8);DS.x+=(DS.tx-DS.x)*k;DS.y+=(DS.ty-DS.y)*k;DS.i=q<-.4||q>N-.35?-1:cl(Math.round(mix(i,j,t)),0,N-1);
  const fl=1+(E.quiet?0:.05*Math.sin(E.t*9)+.04*Math.sin(E.t*23.7)),end=1-ss(N-.45,N+.1,q);
  for(const[n,v]of[[i,1-ss(0,.55,t)],[j,ss(.45,1,t)]]){if(v<=.01)continue;const p=DESC[n][0],x=E.tex(p);if(!x)continue;const sun=p==='sun',isis=p==='isis',z=1.04+.1*cl(q-n+.5,0,1);
    if(sun){const r=tall(x,sm?W*.5:W*.66,sm?H*.34:H*.5,H*(sm?.62:1.18)*(1+.015*Math.sin(E.t*2))),g=ss(0,1,v);E.plate(x,r,{ink:PAL.sunny3[0],paper:PAL.sunny3[1],a:X*end*g,r:1,k:1.6,b:.24,f:[.16,.16,.16,.16],lamp:[r[0]+r[2]/2,r[1]+r[3]/2,r[2]*.85,1.5],lit:.03})}
    else if(isis){const r=tall(x,sm?W*.5:W*.68,sm?H*.33:H*.5,H*(sm?.66:1.02));E.plate(x,r,{ink:PAL.cave[0],paper:[.96,.8,.55],a:X*end*v,r:1,k:1.15,f:[.06,.03,.06,.03],lamp:[DS.x,DS.y,Math.max(W,H)*.6*fl,1],lit:.28})}
    else E.plate(x,full(x,z,.5,.5-.1*(q-n)),{ink:PAL.cave[0],paper:PAL.cave[1],a:X*end*v,r:1,k:1.25,b:.03,lamp:[DS.x,DS.y,(sm?H*.3:H*.5)*fl,1.1],lit:.035})}}
L('veil',null,5.7,18.6,{paint:descPaint,need:['carc4','carc6'],i:.7,o:.4,pal:PAL.cave,solid:1});

/* the seal, the goat: the camera visits each part */
const ZM={};const visit=(key,list,st,step,off)=>(l,s,x)=>{const W=E.W,H=E.H,sm=E.small,N=list.length,q=(s-st)/step-off,[i,j,t]=hop(q,N,.45),a=list[i],b=list[j],v=n=>mix(a[n],b[n],t),e=ss(-1,0,q)*(1-ss(N-.45,N+.25,q)),[fx,fy]=spot(),hh=r=>(sm?W*.42:H*.44)/r*(x.h/x.w)*(sm?.95:1),h0=sm?H*.6:H*1.06;let h=lmix(h0,Math.max(h0,Math.min(hh(v(2)),h0*2.6)),e),w=h*x.w/x.h,cx=mix(.5,v(0),e),cy=mix(.5,v(1),e),X=mix(sm?W*.5:W*.66,fx,e)-cx*w,Y=mix(sm?H*.36:H*.5,fy,e)-cy*h;if(h>H)Y=cl(Y,H-h,0);ZM[key]={q,X,Y,w,h,i:q<-.4||q>N-.3?-1:cl(Math.round(mix(i,j,t)),0,N-1),e};return[X,Y,w,h]};
CAM.seal=visit('seal',SEAL,11.3,.86,.1);CAM.levi=visit('levi',GOATS,8,1.45,.12);

/* turned over: the hanged giant behind the star */
const TU={q:-9,r:0};
L('goat',null,19.5,24.4,{paint:(s,X)=>{veil(hex('#070812'),X);const q=TU.q=(s-19.5)/1.2-.12;TU.r=ss(.5,1.15,q);const x=E.tex('orion');if(!x)return;const W=E.W,H=E.H,sm=E.small,v=ss(1.35,2,q);if(v<=0)return;const r=tall(x,sm?W*.5:W*.68,sm?H*.34:H*.5,H*(sm?.64:1.04));E.plate(x,r,{ink:PAL.hang[0],paper:PAL.hang[1].map(v=>v*.62),a:X*v,r:1,k:1.2,f:[.06,.04,.06,.04],rot:Math.PI})},need:['orion'],i:.6,o:.4,pal:PAL.hang,solid:1});

/* the furnace --------------------------------------------------------------------------------------------------- */
const FP3=[['#1A0E07','#D8B489','#3A2013'],['#020202','#7B766E','#0B0A0A'],['#081A22','#8CC7B4','#0C3038'],['#2B2C30','#FBF8F0','#4F555D'],['#2E0502','#F6BC5E','#8A150B']].map(r=>r.map(hex)),FU={q:-9,i:-1,user:0,h:0,pal:FP3[0]};
const l3=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
function workPaint(s,X,l){const W=E.W,H=E.H,sm=E.small,N=WORK.length,auto=(s-5.9)/2.2-.18;if(FU.user){FU.h+=(FU.user-1-FU.h)*.12;if(Math.abs(auto-FU.at)>.35)FU.user=0}else FU.h+=(auto-FU.h)*(Math.abs(auto-FU.h)>2?1:.25);const q=FU.q=FU.h,[i,j,t]=hop(q,N,.5);
  const ink=l3(FP3[i][0],FP3[j][0],t),pap=l3(FP3[i][1],FP3[j][1],t),bg=l3(FP3[i][2],FP3[j][2],t);l.pal=[bg,pap];FU.i=auto<-.4?-1:cl(Math.round(mix(i,j,t)),0,N-1);FU.auto=auto;FU.white=ss(.35,.75,1-Math.abs(mix(i,j,t)-3));
  if(X>=1)E.paper(bg,1);else veil(bg,X);const cx=sm?W*.5:W*.68,hot=(.3+.7*cl(q/4))*(1+(E.quiet?0:.06*Math.sin(E.t*8)));E.wash([cx-H*.04,H*(sm?.66:1.02),H*.08,H*.04],[.95,.33,.08],X*.6*hot,H*(sm?.4:.62));
  for(const[n,v]of[[i,1-ss(.15,.8,t)],[j,ss(.2,.85,t)]]){const x=E.tex(WORK[n][0]);if(!x||v<=.01)continue;const r=tall(x,cx,sm?H*.32:H*.5,H*(sm?.6:1.0)),sh=E.quiet?0:Math.sin(E.t*13)*.6*hot;r[0]+=sh;E.plate(x,r,{ink,paper:pap,a:X*(n===i&&t>0?1:v),r:v,k:1.15,b:.04,seed:n,mode:2})}}
L('work',null,5.6,19.25,{paint:workPaint,need:['flask1','flask2'],i:.7,o:.4,pal:[FP3[0][2],FP3[0][1]],solid:1});

/* stars and sparks */
FX.push(S=>{const K=S-START.sky,P=S-START.pieces,V=S-START.veil,C=S-START.silence,G=S-START.goat,W=S-START.work,n=E.small?260:560;
  if((K>21&&K<31)||(P>14&&P<15.3)||(P>25.8&&P<31.9)||(C>23.4&&C<29.6)||(G>19.8&&G<21.6))E.slivers(0,n,0,[.93,.92,.88]);
  if(V>6.2&&V<18.3)E.slivers(2,150,ss(6.2,7,V)*(1-ss(17.6,18.2,V)),[1,.55,.22]);if(C>30.9&&C<32)E.slivers(2,200,.9,[1,.5,.2]);if(W>6&&W<19.4)E.slivers(2,200,.25+.6*cl(FU.q/4),[1,.55,.2])});

{const o=[...document.querySelectorAll('.ch')].map(c=>c.id);LAY.sort((p,q)=>o.indexOf(p.c)-o.indexOf(q.c)||p.a-q.a)}
