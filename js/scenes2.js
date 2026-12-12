'use strict';
/* Part two: where every plate sits, and the scenes that need a camera of their own. */
Object.assign(PAL,Object.fromEntries(Object.entries({
  rain:['#05090C','#A9BBC4'],og:['#06070A','#A8A79F'],spirit:['#0A0806','#CDBE9E'],tree:['#1B1A12','#E4DFCB'],clay:['#1D150E','#E6D6BC'],map:['#14211F','#DDE2D6'],
  hero:['#120E0A','#CDBBA0'],nile:['#14100A','#DFC79A'],atl:['#12222A','#D5DDD6'],god:['#0A1214','#A9C0BE'],ring:['#1A2324','#E2DFCB'],ring2:['#0A1416','#A7BDBA'],bull:['#080403','#D08A4E'],
  maze:['#1C1812','#E6DCC4'],sage:['#0B0F12','#B7AF98'],star:['#DCD8C4','#0A0E18'],sand:['#1B130A','#E4C898'],nimh:['#1A140C','#E7DCC2'],nin:['#0F0C0A','#C9BBA4'],eden:['#1A1A10','#DFDCC0'],
  city:['#17150F','#E3D9BE'],green:['#0E1A12','#CBD8BE'],shin:['#17120D','#E0CDAE'],climb:['#15131A','#DCCFBC'],far:['#12141A','#C6C2BA'],ash:['#1A1512','#DDCFB8'],brick:['#140C08','#D2AE86'],
  stone2:['#15120D','#C9BEA6'],hand:['#1C1712','#EADFC8'],hush:['#0C0907','#B89F7C'],snake:['#070A08','#9DB08A'],well:['#0B0A0C','#BCA98C'],fire:['#0D0403','#E09A62'],garden:['#140A06','#E7B57E'],tent:['#14100A','#D9C39A'],
  go:['#0F1012','#BFBCAF'],land:['#1B1A14','#E6DEC6'],sod:['#120505','#D59468'],spy:['#10140E','#CBD0B4'],rind:['#170808','#DDB096'],night2:['#0A0D12','#8E98A0'],
  war:['#100A09','#C9AE94'],mist:['#2A2E30','#DEE1DC'],jord:['#0A0D12','#AEB9C2'],jer:['#1D1309','#E4C99C'],jer2:['#150E08','#DCBE92'],sunny:['#120C06','#E8C890'],heb:['#14140D','#D9D3B2'],ruth:['#14110F','#CFC3B2'],
  gol:['#15100C','#D9C6A6'],brook:['#17201F','#DFE3D8'],dav:['#120D0A','#D6BFA2']
}).map(([k,v])=>[k,v.map(hex)])));

/* plain plates ------------------------------------------------------------------------------------------------ */
L('two','deluge',-1.2,3.0,{i:1.2,pal:PAL.rain,con:1.2,cam:[[-1.2,.5,.2,1.0],[3,.5,.8,1.12]]});
L('after','arkrain',-.35,4.75,{i:.8,pal:PAL.rain,con:1.2,bri:.02,cam:[[-.35,.45,.1,1.02],[4.7,.5,.9,1.1]]});
L('after','seat',4.15,7.85,{i:.9,pal:PAL.og,con:1.3,cam:[[4.15,.6,.16,1.0],[5.4,.55,.36,1.0],[7.8,.5,.5,1.05]]});
L('after','coco',7.3,10.0,{i:.7,pal:PAL.spirit,con:1.2,cam:[[7.3,.5,.34,1.0],[10,.45,.74,1.04]]});
L('after','voyage',9.55,11.1,{i:.7,pal:PAL.spirit,con:1.35,cam:[[9.5,.5,.25,1.0],[11.1,.5,.6,1.05]]});
L('after','noahtree',10.6,15.0,{i:.9,pal:PAL.tree,cam:[[10.6,.5,.98,1.0],[12.2,.5,.8,1.0],[15,.5,.06,1.0]]});
L('same','tablet',-.45,5.1,{i:.9,pal:PAL.clay,cam:[[-.4,.35,.2,1.1],[5.1,.65,.85,1.25]]});
L('same','herolion',22.2,27.7,{i:.9,pal:PAL.hero,con:1.2,at:.27,f:[.05,.02,.05,.02],cam:[[22.2,.5,.05,.5],[27.7,.5,.5,.54]],m:[[22.2,.5,.04,1.0],[27.7,.5,.4,1.0]]});
L('atlantis','portico',-.6,5.5,{i:.9,pal:PAL.nile,con:1.2,cam:[[-.6,.25,.3,1.14],[5.5,.8,.7,1.2]]});
L('atlantis','atlmap',5.05,6.75,{i:.6,pal:PAL.atl,con:1.15,cam:[[5.05,.35,.4,1.02],[6.75,.6,.6,1.1]]});
L('atlantis','seagods',6.3,9.3,{i:.7,pal:PAL.god,con:1.2,cam:[[6.3,.25,.3,1.1],[9.3,.8,.7,1.14]]});
L('atlantis','maze',24.4,26.4,{i:.55,pal:PAL.maze,con:1.2,cam:[[24.8,.49,.5,1.0],[26.4,.492,.487,2.6]]});
L('sages','oannes',-.4,2.1,{i:.8,o:.45,pal:PAL.sage,at:.24,f:[.06,.02,.06,.02],cam:[[-.4,.5,.05,.42],[2.6,.5,.4,.45]],m:[[-.4,.5,.04,1.0],[2.6,.5,.3,1.0]]});
L('sages','oannes',6.4,10.65,{i:.7,pal:PAL.sage,at:.74,f:[.06,.02,.06,.02],cam:[[6.7,.5,.04,.4],[10.6,.5,.95,.4]],m:[[6.7,.5,.03,1.0],[10.6,.5,.5,1.0]]});
L('sages','dendera',17.1,18.7,{i:.7,pal:PAL.nile,con:1.2,cam:[[17.1,.5,.3,1.02],[18.7,.5,.6,1.12]]});
L('sages','sphinx',18.3,22.4,{i:.7,pal:PAL.sand,cam:[[18.3,.3,.3,1.02],[22.4,.4,.75,1.14]]});
L('nimrod','nimhead',-.5,3.6,{i:.9,o:.4,pal:PAL.nimh,mode:1,at:.7,cam:[[-.5,.5,.3,.66],[3.6,.5,.9,.7]],m:[[-.5,.5,.3,1.0],[3.6,.5,.7,1.0]]});
L('nimrod','ninurta',3.15,6.9,{i:.8,pal:PAL.nin,cam:[[3.15,.2,.5,1.3],[4.3,.82,.5,1.24],[6.9,.97,.5,1.3]]});
L('nimrod','adamcalls',6.45,13.1,{i:.8,pal:PAL.eden,cam:[[6.45,.5,.05,1.0],[8,.5,.28,1.0],[11.8,.5,.5,1.0],[13.5,.5,.93,1.03]]});
L('nimrod','cities',12.5,14.7,{i:.6,pal:PAL.city,cam:[[13,.5,.22,1.0],[14.7,.5,.9,1.05]]});
L('nimrod','nimrod',14.3,16.35,{i:.7,o:.4,pal:PAL.nimh,mode:1,at:.3,cam:[[14.3,.5,.04,.62],[16.7,.5,.6,.64]],m:[[14.3,.5,.05,1.1],[16.7,.5,.4,1.1]]});
L('nimrod','emerald',15.75,22.5,{i:.55,pal:PAL.green,cam:[[16.2,.5,.16,1.0],[17.9,.5,.45,1.7],[19.7,.5,.3,1.4],[22.5,.5,.6,1.02]]});
L('babel','plan',-.45,3.3,{i:.9,pal:PAL.shin,cam:[[-.45,.5,.03,1.0],[3.3,.5,.78,1.04]]});
L('babel','works',2.9,7.2,{i:.8,pal:PAL.shin,cam:[[2.9,.5,.1,1.0],[7.2,.5,.9,1.04]]});
L('babel','babel',6.7,19.5,{i:.8,pal:PAL.climb,fn:'climb'});
L('babel','grand',19,21.4,{i:.8,o:.6,pal:PAL.far,cam:[[19,.5,.05,1.04],[22.3,.5,.5,1.04]]});
L('babel','tongues',26.5,28.2,{i:.55,pal:PAL.war,cam:[[26.9,.5,.3,1.0],[28.4,.5,.75,1.02]]});
L('babel','snap',27.75,29.5,{i:.4,pal:PAL.ash,con:1.35,cam:[[28,.45,.15,1.02],[29.5,.5,.7,1.1]]});
L('babel','crash',29.05,30.2,{i:.5,pal:PAL.ash,cam:[[29,.45,.2,1.04],[30.2,.5,.6,1.12]]});
L('babel','ruin',29.7,31.5,{i:.8,pal:PAL.ash,con:1.15,cam:[[29.7,.5,.3,1.04],[31.5,.5,.6,1.12]]});
L('brothers','haul1',-.45,3.9,{i:.9,pal:PAL.stone2,con:1.3,cam:[[-.45,.2,.45,1.35],[3.9,.75,.6,1.5]]});
L('brothers','bricks',10.75,13.8,{i:.8,pal:PAL.brick,cam:[[10.7,.3,.5,1.1],[13.8,.6,.6,1.2]]});
L('brothers','ouro',12.75,19.4,{i:.55,pal:PAL.snake,fn:'coil'});
L('brothers','harut',18.75,20.9,{i:.5,pal:PAL.well,con:1.15,cam:[[19.3,.5,.1,1.0],[21.15,.5,.85,1.02]]});
L('brothers','crouch',20.15,26.25,{i:.55,pal:PAL.fire,con:1.3,cam:[[20.7,.6,.14,1.0],[26.2,.5,.5,1.05]]});
L('brothers','furnace',25.5,27.75,{i:.6,pal:PAL.garden,con:1.15,cam:[[25.8,.5,.2,1.0],[27.75,.5,.8,1.0]]});
L('brothers','blessing',27.35,30.4,{i:.7,pal:PAL.tent,cam:[[27.3,.5,.3,1.0],[30.4,.5,.75,1.04]]});
L('nations','abrahamgo',-.45,3.7,{i:.9,pal:PAL.go,cam:[[-.45,.4,.2,1.04],[3.7,.6,.8,1.12]]});
L('nations','canaan',2.75,14.6,{i:.5,pal:PAL.land,con:1.2,fn:'land'});
L('nations','sodom',13.8,19.2,{i:.6,pal:PAL.sod,cam:[[14.45,.5,.08,1.0],[19.2,.5,.85,1.04]]});
L('nations','spies',18.8,20.95,{i:.7,pal:PAL.spy,cam:[[18.8,.5,.2,1.0],[20.95,.5,.7,1.04]]});
L('nations','pome',20.4,25.0,{i:.7,o:.5,f:[.06,.03,.06,.03],pal:PAL.rind,fn:'rind'});
L('nations','hebron',24.45,30.2,{i:.6,pal:PAL.night2,con:1.3,cam:[[24.8,.3,.4,1.06],[30.2,.7,.6,1.14]]});
L('war','battle',-.4,2.9,{i:.8,pal:PAL.war,cam:[[-.4,.4,.4,1.06],[2.9,.6,.6,1.14]]});
L('war','hercules',2.4,7.75,{i:.6,o:.5,f:[.07,.03,.07,.03],pal:PAL.mist,fn:'wall'});
L('war','hercules',10.3,14.0,{i:.5,o:.5,f:[.07,.03,.07,.03],pal:PAL.mist,con:1.3,bri:0,at:.7,cam:[[10.8,.5,.05,.6],[11.8,.5,.16,.62],[12.3,.55,1,.78],[13.7,.5,.5,.335],[14.4,.5,.5,.33]],m:[[10.8,.5,.06,1.1],[11.8,.5,.18,1.1],[12.3,.6,1,1.5],[13.7,.5,.1,1.0],[14.4,.5,.1,1.0]]});
L('war','jordan',13.65,15.8,{i:.5,pal:PAL.jord,cam:[[14,.3,.4,1.06],[15.8,.7,.6,1.12]]});
L('war','jericho',26.2,28,{i:.6,pal:PAL.jer2,cam:[[26.2,.5,.3,1.0],[28,.5,.75,1.04]]});
L('war','sunrays',27.55,30.1,{i:.7,pal:PAL.sunny,cam:[[27.5,.35,.1,1.06],[30.1,.5,.7,1.1]]});
L('war','amor',29.7,31.6,{i:.6,pal:PAL.war,cam:[[29.7,.5,.12,1.0],[31.6,.5,.7,1.04]]});
L('war','hebron',31.15,35.4,{i:.8,pal:PAL.heb,cam:[[31.1,.3,.4,1.06],[35.4,.65,.55,1.16]]});
L('war','naomi',35.05,39.1,{i:.8,pal:PAL.ruth,cam:[[35,.5,.1,1.0],[36.8,.5,.5,1.0],[39.1,.5,.8,1.04]]});
L('war','goliathpl',38.6,44.55,{i:.8,pal:PAL.gol,cam:[[38.6,.35,.4,1.02],[39.5,.2,.14,1.7],[40.6,.22,.42,1.8],[41.6,.4,.2,1.8],[42.9,.55,.5,1.04],[44.5,.6,.6,1.0]],m:[[38.6,.3,.4,1.0],[39.5,.22,.16,1.5],[40.6,.22,.44,1.5],[41.6,.4,.3,1.5],[42.9,.45,.6,1.0],[44.5,.6,.6,1.0]]});
L('war','goliath',49.35,52,{i:.8,pal:PAL.dav,cam:[[49.3,.5,.2,1.0],[52,.5,.8,1.04]]});
L('war','hebron',51.65,54,{i:.7,pal:PAL.heb,cam:[[51.6,.65,.4,1.1],[54,.45,.5,1.2]]});
L('war','hands1',53.6,56.0,{i:.8,o:.45,pal:PAL.hush,con:1.2,cam:[[53.6,.875,.583,1.55],[57.3,.875,.585,1.95]],m:[[53.6,.875,.57,2.6],[57.3,.875,.575,2.9]]});

/* ground colour */
[['two',-.9,'#E5DECE'],['two',.1,'#070B0E'],['after',7,'#07080B'],['after',10.4,'#0A0806'],['after',11.2,'#E4DFCB'],['same',0,'#E6D6BC'],['same',4.6,'#DDE2D6'],['same',22.1,'#DDE2D6'],['same',22.6,'#15110D'],
 ['atlantis',0,'#14100A'],['atlantis',8.05,'#0A1214'],['atlantis',8.7,'#E2DFCB'],['atlantis',18.3,'#E2DFCB'],['atlantis',19,'#0A0504'],['atlantis',24.35,'#0A0504'],['atlantis',24.95,'#E6DCC4'],['atlantis',26.5,'#E2DFCB'],['atlantis',29.6,'#E2DFCB'],['atlantis',30.3,'#0A1416'],
 ['sages',0,'#0A0F13'],['sages',1.5,'#0A0F13'],['sages',2.0,'#DCD3BD'],['sages',6.25,'#DCD3BD'],['sages',6.75,'#0A0F13'],['sages',17,'#0A0E18'],['sages',21.7,'#1B130A'],['nimrod',-.3,'#1B130A'],['nimrod',.35,'#E7DCC2'],['nimrod',3.3,'#E7DCC2'],['nimrod',4,'#0F0C0A'],['nimrod',13.9,'#E7DCC2'],['nimrod',15.8,'#E7DCC2'],['nimrod',16.4,'#CBD8BE'],
 ['babel',0,'#E0CDAE'],['babel',19.4,'#1A1A20'],['babel',21.7,'#0D0C11'],['babel',27.5,'#0D0C11'],['babel',28.1,'#DDCFB8'],['babel',31.2,'#DDE2D6'],['babel',33.8,'#DDE2D6'],['brothers',0,'#15120D'],['brothers',3.2,'#15120D'],['brothers',3.9,'#EADFC8'],['brothers',10.5,'#EADFC8'],['brothers',11.2,'#140C08'],['brothers',19.8,'#0B0A0C'],['brothers',25.8,'#0D0403'],
 ['nations',0,'#0F1012'],['nations',2.7,'#0F1012'],['nations',3.3,'#E6DEC6'],['nations',13.8,'#E6DEC6'],['nations',14.4,'#120505'],['nations',24.7,'#170808'],['nations',25.4,'#0A0D12'],['war',2.2,'#100A09'],['war',2.8,'#DEE1DC'],['war',13.5,'#DEE1DC'],['war',13.95,'#0A0D12'],['war',15.3,'#0A0D12'],['war',15.9,'#E4C99C'],['war',26,'#E4C99C'],['war',26.8,'#150E08'],['war',44.1,'#15100C'],['war',44.7,'#DFE3D8'],['war',49.3,'#DFE3D8'],['war',49.9,'#120D0A'],['war',55.4,'#0C0907'],['war',55.85,'#E5DECE'],['war',66,'#E5DECE']
].forEach(([c,s,h])=>BG.push({c,s,h:hex(h)}));
const PALE2=[['after',10.9,14.6],['same',0,22.2],['atlantis',5.2,6.4],['atlantis',8.35,18.6],['atlantis',24.7,30.1],['sages',1.8,6.5],['nimrod',0,3.4],['nimrod',6.7,22.3],['babel',0,19.2],['babel',27.9,34.2],['brothers',3.6,10.8],['nations',3.0,14.2],['war',2.6,13.7],['war',15.6,26.3],['war',44.4,49.5],['war',55.75,99]];

/* helpers ----------------------------------------------------------------------------------------------------- */
const lmix=(a,b,t)=>Math.exp(mix(Math.log(a),Math.log(b),t)),veil=(c,a)=>E.wash([-400,-400,E.W+800,E.H+800],c,a,20),spot=()=>E.small?[E.W*.5,E.H*.31]:[E.W*.67,E.H*.47];
/* hold on each stop, then travel: returns the two stops and how far between them */
const hop=(q,n,h=.4)=>{q=cl(q,0,n-1);const i=Math.min(n-2,Math.floor(q));return[i,i+1,ss(h,1,q-i)]};

/* the world map: sixteen floods, once round the earth ---------------------------------------------------------- */
const SH={q:-9,i:-1,all:0,pick:-1,pm:0,X:0,Y:0,w:1,h:1,on:false,k:SHORES.map(()=>0),t:0};
function shorePaint(s,X,l){const x=E.tex('atlas');if(!x)return;const W=E.W,H=E.H,sm=E.small,N=SHORES.length,a=s-4.7,q=SH.q=a/.86-.1,[fx,fy]=spot(),near=sm?W*5.6:Math.max(W*2.7,H*5),far=sm?W*1.35:H*1.925*.94;
  const [i,j,t]=hop(q,N),A=SHORES[i],B=SHORES[j],d=Math.hypot(B[4]-A[4],(B[5]-A[5])*.5),lift=1-.36*Math.sin(Math.PI*t)*Math.min(1,d*5);
  const ent=ss(-1.1,-.05,q),all=SH.all=ss(N-.55,N+.3,q);let cx=mix(A[4],B[4],t),cy=mix(A[5],B[5],t),w=near*lift;
  cx=mix(.5,cx,ent);cy=mix(.5,cy,ent);w=lmix(far,w,ent);let px=mix(W*.5,fx,ent),py=mix(sm?H*.3:H*.5,fy,ent);
  cx=mix(cx,1.5,all);cy=mix(cy,.5,all);w=lmix(w,far,all);px=mix(px,W*.5,all);py=mix(py,sm?H*.27:H*.5,all);
  const dt=Math.min(.1,E.t-SH.t);SH.t=E.t;if(all<.9)SH.pick=-1;SH.pm+=((SH.pick>=0?1:0)-SH.pm)*(1-Math.exp(-dt*4));if(SH.pick>=0)SH.last=SH.pick;if(SH.pm>.002){const P=SHORES[SH.last],e=ss(0,1,SH.pm),X0=P[4]<1?P[4]+1:P[4];cx=mix(cx,X0,e);cy=mix(cy,P[5],e);w=lmix(w,near*.8,e);px=mix(px,fx,e);py=mix(py,fy,e)}
  const h=w*x.h/x.w,X0=px-cx*w,Y0=py-cy*h;Object.assign(SH,{X:X0,Y:Y0,w,h});const o={ink:PAL.map[0],paper:PAL.map[1],a:1,r:X,k:1.2,b:0,seed:3};
  if(X>=1)E.paper(PAL.map[1],1);for(let n=Math.floor(-X0/w);X0+n*w<W;n++)E.plate(x,[X0+n*w,Y0,w,h],o);
  /* the pictures come up beside each place as you reach it, and stay on the map */
  const nr=1-all*(1-SH.pm),zz=w/near;SHORES.forEach((p,k)=>{const v=SH.k[k]=ss(k-.4,k+.12,q);if(v<=0)return;const vx=E.tex(p[3]);if(!vx)return;const r=vx.h/vx.w,wide=r<.94,nw=W*(sm?(wide?.54:.34):(wide?.235:.14))*zz,ox=W*(sm?(wide?0:.28):(wide?.058:.155))*zz,oy=H*(sm?(wide?.15:.02):(wide?.275:.03))*zz,vw=mix(p[8]*w*(sm?2.2:1.75),nw,nr),vh=vw*r;
    for(const n of[-1,0,1]){const cx=mix(X0+(p[6]+n)*w,X0+(p[4]+n)*w+ox,nr),cy=mix(Y0+p[7]*h,Y0+p[5]*h+oy,nr);if(cx+vw/2<0||cx-vw/2>W||cy+vh/2<0||cy-vh/2>H)continue;E.plate(vx,[cx-vw/2,cy-vh/2,vw,vh],{ink:PAL.map[0],paper:PAL.map[1],a:X,r:Math.min(v,ss(0,.6,E.t-vx.born)),k:1.25,b:.02,seed:k,f:[.07,.07,.07,.07]})}})}
L('same',null,3.95,23.1,{paint:shorePaint,need:['atlas','tablet','jamshid'],i:.8,pal:PAL.map,solid:1});

/* Atlantis from above ------------------------------------------------------------------------------------------ */
const AT=[[0,0,.0335],[0,30,.0118],[0,12.1,.105],[0,9.6,.11],[0,5.2,.15],[0,2.2,.25],[0,0,.5],[0,0,.036]];
function ringPaint(s,X){const q=SH.ring=s-8.95,[i,j,t]=hop(q,8,.36),A=AT[i],B=AT[j],k=E.small?.5:1,z=E.H*lmix(A[2],B[2],t)*k,x=mix(A[0],B[0],t),y=mix(A[1],B[1],t),c=spot();const g=n=>ss(n-.5,n+.1,q)*(1-.45*ss(n+.8,n+1.4,q));
  E.plan({c:[c[0]-x*z,c[1]-y*z],z,sw:ss(-.5,.8,q)*1.02,ink:PAL.ring[0],paper:PAL.ring[1],r:X,g:[g(3),g(4),g(5),g(6)]})}
L('atlantis',null,8.1,19.05,{paint:ringPaint,need:['bull'],i:.6,o:.6,pal:PAL.ring,solid:1});
L('atlantis',null,26.0,29.05,{paint:(s,X)=>{const z=E.H*kf([[26,.062],[29,.036]],s)*(E.small?.5:1),c=spot();E.plan({c,z,ink:PAL.ring[0],paper:PAL.ring[1],r:X,g:[.6,.6,.8,.8]})},i:.7,o:1.3,pal:PAL.ring,solid:1});
L('atlantis',null,29.6,33.3,{paint:(s,X)=>{const d=ss(29.8,30.35,s),z=E.H*(E.small?.02:.036),m=n=>PAL.ring[n].map((v,i)=>mix(v,PAL.ring2[n][i],d));E.plan({c:[E.W*.5,E.H*.5],z,sk:ss(30.25,32.6,s),ink:m(0),paper:m(1),r:X,g:[0,0,.7*(1-d),.6*(1-d)]});ST.tone.deep=d},i:.6,o:.5,pal:PAL.ring2,solid:1});

/* ten kings in the dark, by what is left of the fire */
function kingPaint(s,X){const x=E.tex('bull');veil(hex('#0A0504'),X);if(!x)return;const W=E.W,H=E.H,fl=1+(E.quiet?0:.05*Math.sin(E.t*7)+.04*Math.sin(E.t*17.3)),dim=mix(1,.5,ss(21.7,22.7,s));const k=Math.max(W/x.w,H/x.h)*1.06,w=x.w*k,h=x.h*k;E.plate(x,[(W-w)/2,(H-h)*kf([[18.7,.3],[25,.8]],s),w,h],{ink:PAL.bull[0],paper:PAL.bull[1],a:X,r:1,k:1.25,b:-.02,lamp:[W*.5,H*.6,Math.max(W,H)*.62*fl,dim],lit:.015})}
L('atlantis',null,18.6,25.3,{paint:kingPaint,need:['bull'],i:.8,o:.5,pal:PAL.bull,solid:1});

/* seven sages, then seven stars ---------------------------------------------------------------------------------- */
const DIP=[[.172,.145],[.282,.095],[.332,.145],[.397,.205],[.398,.308],[.51,.347],[.549,.247]],SV={q:-9,p:0,f:[],b:[0,0,1,1]};
function sevenPaint(s,X){const x=E.tex('oannes'),y=E.tex('bear'),W=E.W,H=E.H,sm=E.small,q=SV.q=(s-10.45)/.56-.15,p=SV.p=ss(7.5,9.1,q);veil(hex('#0A0E18'),X);
  if(y){const w=sm?W*2.1:Math.max(H*1.5,W*.92),h=w*y.h/y.w,bx=sm?W*.5-.36*w:W*.5-.42*w,by=sm?H*.07:(H-h)*.28;SV.b=[bx,by,w,h];if(p>.02)E.plate(y,[bx,by,w,h],{ink:PAL.star[0],paper:PAL.star[1],a:X*p*.85,r:ss(.1,.9,p),k:1.3,b:.04,f:[.08,.08,.08,.08],seed:2})}
  const fw=sm?W*.46:Math.min(W/7*.99,H*.28),ac=cl(q,0,6),pan=sm?W*.5-(ac+.5)*fw:(W-fw*7)/2,fh=x?fw*x.h/x.w:fw*2.45,top=sm?H*.08:Math.max(H*.075,H*.43-fh/2);SV.f=SAGES.map((g,i)=>[pan+(i+.5)*fw,top+fh*.12]);SV.fw=fw;SV.bot=top+fh;
  if(x&&p<1)SAGES.forEach((g,i)=>{const on=ss(i-.35,i+.1,q),now=on*(1-ss(i+.75,i+1.2,q)),L=(.16+.42*on+.42*now)*(1-p);if(L<.02)return;E.plate(x,[pan+i*fw+fw*.03,top-now*H*.012,fw*.94,fh],{ink:PAL.sage[0],paper:PAL.sage[1].map(v=>v*Math.min(1,L+.1)),a:X*Math.min(1,L*1.6),r:ss(-.8,.2,q-i*.15+.6),k:1.25,seed:i,f:[.05,.02,.05,.02]})})}
L('sages',null,10.25,17.5,{paint:sevenPaint,need:['bear','oannes'],i:.7,pal:PAL.sage,solid:1});

/* cameras --------------------------------------------------------------------------------------------------------- */
const CB={q:0,hp:0,X:0,Y:0,w:1,h:1},LD={q:-9,X:0,Y:0,w:1,h:1},CO={X:0,Y:0,w:1,h:1},SC={p:0,X:0,Y:0,w:1,h:1};
CAM.climb=(l,s,x)=>{const W=E.W,H=E.H,sm=E.small,q=CB.q=(s-6.8)/1.55-.1,hp=CB.hp=kf([[0,0],[1,.05],[2,.2],[3,.42],[4,.68],[5,1]],q),w=sm?lmix(W*2,W*2.9,hp):lmix(W*1.2,Math.max(W*1.6,H*2.6),hp),h=w*x.h/x.w,X=cl((sm?W*.5:W*.69)-.62*w,W-w,0),Y=cl(mix(H*.6,H*.5,hp)-mix(.84,.09,hp)*h,H-h,0);Object.assign(CB,{X,Y,w,h});return[X,Y,w,h]};
CAM.land=(l,s,x)=>{const W=E.W,H=E.H,sm=E.small,N=TRIBES.length,q=LD.q=(s-3.4)/.9-.1,[i,j,t]=hop(q,N),A=TRIBES[i],B=TRIBES[j],zm=z=>(sm?W*1.5:Math.max(W,H*1.5))*z*.62,[fx,fy]=spot();const end=ss(N-.5,N+.1,q);let w=lmix(zm(A[6]),zm(B[6]),t),cx=mix(A[3],B[3],t),cy=mix(A[4],B[4],t);const h=w*x.h/x.w,X=cl(fx-cx*w,W-w,0),Y=cl(fy-cy*h,H-h,0);Object.assign(LD,{X,Y,w,h,i:q-i>.7?j:i});return[X,Y,w,h]};
CAM.rind=(l,s,x)=>{const W=E.W,H=E.H,sm=E.small,q=(s-20.6)/1.15,[fx,fy]=spot(),w=q<1?lmix(W*(sm?11:7.4),H*(sm?.62:1.9),ss(.42,1,q)):lmix(H*(sm?.62:1.9),H*(sm?.5:.9),ss(0,1,(q-1)/1.2)),h=w*x.h/x.w,c=ss(1,2.2,q),e=ss(.5,1,q),px=mix(W*.5,fx,e),py=mix(H*.45,fy,e);return[px-mix(.42,.5,c)*w,py-mix(.3,.5,c)*h,w,h]};
CAM.wall=(l,s,x)=>{const W=E.W,H=E.H,sm=E.small,q=ST.leg=(s-2.6)/1.3,[fx,fy]=spot(),w1=H*(sm?.75:1.75),w2=H*(sm?.48:.7),w=q<1?lmix(W*(sm?11:6.6),w1,ss(.38,1,q)):lmix(w1,w2,ss(.3,1,q-1)),h=w*x.h/x.w,c=ss(1.3,2,q),e=ss(.38,1,q),px=mix(W*.5,fx,e),py=mix(H*.5,fy,e);return[px-mix(.645,.5,c)*w,py-mix(.735,.5,c)*h,w,h]};
CAM.coil=(l,s,x)=>{const W=E.W,H=E.H,sm=E.small,z=kf([[13.3,1.16],[19.3,1.0]],s);let w,h,X,Y;if(sm){w=W*1.5*z;h=w*x.h/x.w;X=W*.5-.525*w;Y=H*.34-.65*h}else{w=Math.max(W,H*1.16*1.12)*z;h=w*x.h/x.w;X=(W-w)*.5;Y=cl(H*.52-.65*h,H-h,0)}Object.assign(CO,{X,Y,w,h});return[X,Y,w,h]};

/* the seventy roads out of Babel */
const LANDS=[[.627,.216],[.592,.215],[.612,.153],[.605,.243],[.682,.212],[.59,.169],[.647,.221],[.681,.162],[.579,.244],[.647,.165],[.664,.196],[.634,.25],[.558,.25],[.854,.265],[.722,.149],[.946,.179],[.739,.301],[.805,.184],[.933,.152],[.712,.221],[.905,.164],[.904,.346],[.881,.197],[.764,.221],[.822,.298],[.792,.144],[.848,.205],[.746,.198],[.717,.338],[.828,.245],[.764,.311],[.76,.267],[.902,.281],[.637,.358],[.588,.369],[.534,.41],[.567,.425],[.645,.495],[.661,.374],[.683,.463],[.622,.535],[.652,.601],[.601,.445],[.609,.355],[.583,.526],[.629,.395],[.623,.58],[.073,.263],[.292,.26],[.165,.202],[.208,.257],[.27,.313],[.107,.18],[.3,.162],[.203,.185],[.138,.203],[.361,.741],[.388,.618],[.413,.652],[.353,.627],[.349,.68],[.328,.561],[.342,.731],[.385,.476],[.96,.535],[.901,.544],[.97,.433],[.036,.579],[.592,.41],[.566,.365]];
L('babel',null,31,34.8,{paint:(s,X)=>{const x=E.tex('atlas');if(!x)return;const W=E.W,H=E.H,w=E.small?W*2.1:Math.max(W*1.02,H*1.95),h=w*x.h/x.w,c=kf([[31,.66],[34.2,.56]],s),X0=E.small?W*.5-c*w:(W-w)/2,Y0=E.small?H*.07:(H-h)*.5;Object.assign(SC,{X:X0,Y:Y0,w,h,p:ss(31.2,33.4,s)});if(X>=1)E.paper(PAL.map[1],1);for(let n=-1;n<2;n++)if(X0+n*w<W&&X0+n*w+w>0)E.plate(x,[X0+n*w,Y0,w,h],{ink:PAL.map[0],paper:PAL.map[1],a:1,r:X,k:1.2,b:0,seed:3})},need:['atlas'],i:.7,pal:PAL.map,solid:1});

/* Bulwer's three sheets of hands */
const HD={q:-9,r:[0,0,1,1]};
function handPaint(s,X){const W=E.W,H=E.H,sm=E.small,N=HANDS.length,q=HD.q=(s-3.5)/.66-.2,[i,j,t]=hop(q,N,.45),T=['hands1','hands2','hands3'].map(E.tex),pos=(p,w)=>{const n=+p[0].slice(-1)-1,x=T[n]||{w:1500,h:2370};return[(n*1.04+(p[1]+.5)/4)*w,(p[2]+.52)/6*w*x.h/x.w]};
  const ent=ss(-1.3,0,q),out=ss(N-.5,N+.3,q),w=lmix(lmix(sm?W*.9:W*.32,sm?W*2.5:H*1.9,ent),sm?W*.9:W*.32,out),a=pos(HANDS[i],w),b=pos(HANDS[j],w),e=ent*(1-out),[fx,fy]=spot(),mid=[w*1.54,w*.78],cx=mix(mid[0],mix(a[0],b[0],t),e),cy=mix(mid[1],mix(a[1],b[1],t),e),X0=mix(W*.5,fx,e)-cx,Y0=mix(H*.5,fy,e)-cy;
  if(X>=1)E.paper(PAL.hand[1],1);const cw=w/4;HD.r=[mix(W*.5,fx,e)-cw/2,mix(H*.5,fy,e)-cw*.54,cw,cw*1.08,e];
  T.forEach((x,n)=>{if(!x)return;const h=w*x.h/x.w,l=X0+n*1.04*w;if(l>W||l+w<0)return;E.plate(x,[l,Y0,w,h],{ink:PAL.hand[0],paper:PAL.hand[1],a:1,r:Math.min(X,ss(0,.6,E.t-x.born)),k:1.2,b:.02,seed:n});});
  if(e>.05){const r=HD.r,d=.62*e,c=PAL.hand[1];for(const q of[[-9,-9,W+18,r[1]+9],[-9,r[1]+r[3],W+18,H],[-9,r[1],r[0]+9,r[3]],[r[0]+r[2],r[1],W,r[3]]])E.wash([q[0]+8,q[1]+8,q[2]-16,q[3]-16],c,d,8)}}
L('brothers',null,3.45,11.15,{paint:handPaint,need:['hands1','hands2','hands3'],i:.8,pal:PAL.hand,solid:1});

/* thirteen times round Jericho */
const MA={a:-9,turn:0,day:0,cr:0,sh:0,c:[0,0],z:1,t:0};
function marchPaint(s,X){const W=E.W,H=E.H,sm=E.small,a=MA.a=s-17.8,six=cl(a/3.7,0,1)*6,f=six-Math.floor(six);MA.turn=six<6?Math.floor(six)+ss(.06,.94,f):6+7*cl((a-3.85)/2.55,0,1);MA.day=six<6?Math.floor(six):6;
  const dt=Math.min(.1,E.t-MA.t);MA.t=E.t;if(a<6.3)MA.sh=0;else if(MA.sh)MA.sh=Math.min(1,MA.sh+dt*.5);MA.cr=Math.max(ss(6.75,7.7,a),MA.sh);const hum=ss(3.8,6.6,a)*(1-ss(.5,1,MA.cr)),sk=E.quiet?0:(hum*.9+ss(0,.2,MA.cr)*(1-MA.cr)*7);
  const c=MA.c=sm?[W*.5,H*.36]:[W*.66,H*.5],z=MA.z=sm?W*.47/9.2:H*.46/9.2;E.plan({m:1,c:[c[0]+Math.sin(E.t*47)*sk,c[1]+Math.cos(E.t*39)*sk],z:z*kf([[-2,.8],[0,1],[6.5,1.04]],a),cr:MA.cr,ink:PAL.jer[0],paper:PAL.jer[1],r:X})}
L('war',null,15.45,26.7,{paint:marchPaint,need:['jericho'],i:.8,pal:PAL.jer,solid:1});

/* five stones from the brook */
const BR={r:[],on:-1,v:[0,0,0,0,0]};
function brookPaint(s,X){const W=E.W,H=E.H,sm=E.small,a=s-44.3;if(X>=1)E.paper(PAL.brook[1],1);else veil(PAL.brook[1],X);E.water(H*(sm?.67:.79)+Math.sin(E.t*.4)*3,PAL.brook[0],PAL.brook[1],.34*X,-.6);
  STONES.forEach((g,i)=>{const x=E.tex('stone'+(i+1));const w=sm?W*.42:Math.min(W*.185,H*.34),h=w*.75,col=sm?(i<3?i:i-3):i,cx=sm?(i<3?W*(.2+.3*col):W*(.35+.3*col)):W*(.5+(i-2)*.188),cy=sm?H*(i<3?.36:.555):H*.5,up=BR.v[i]+=((BR.on===i?1:0)-BR.v[i])*.12,y=cy-up*H*.03;BR.r[i]=[cx-w*.5,cy-h*.5,w,h];const ap=ss(-.2+i*.1,.35+i*.1,a);if(x&&ap>0)E.plate(x,[cx-w*(.5+up*.05),y-h*(.5+up*.05),w*(1+up*.1),h*(1+up*.1)],{ink:PAL.brook[0],paper:PAL.brook[1],a:X,r:ap,k:1,b:0,mode:1,seed:i})})}
L('war',null,44.1,49.85,{paint:brookPaint,need:['stone1','stone2','stone3','stone4','stone5'],i:.7,o:.4,pal:PAL.brook,solid:1});

/* rain, embers, stars, mist */
FX.push((S,bg)=>{const A=S-START.after,T=S-START.two,K=S-START.atlantis,G=S-START.sages,B=S-START.brothers,W=S-START.war;
  if(T>-.6&&A<8.1)E.slivers(1,E.small?320:760,ss(-.5,.8,T)*(1-ss(7.3,8,A))*.75,[.8,.88,.92]);
  if(A>4.4&&A<8.2){const y=kf([[4.4,1.1],[5.3,.83],[7,.86],[8.1,1.2]],A,1);E.water(y*E.H,PAL.og[0],PAL.og[1].map(v=>v*.7),.5,-.1)}
  if(K>19.1&&K<25.2)E.slivers(2,130,ss(19.1,19.9,K)*(1-ss(24.5,25.1,K)),[1,.5,.2]);
  if(G>14.7&&G<17.6)E.slivers(0,E.small?260:520,0,[.95,.93,.86]);
  if(B>21&&B<27.8)E.slivers(2,190,ss(21,21.8,B)*(1-ss(27,27.7,B)),[1,.5,.22]);
  if(W>2.4&&W<6.6){const m=kf([[2.4,.5],[3.2,.62],[4.1,.42],[5.1,.1],[6.4,0]],W);if(m>.01){E.wash([-200,E.H*.35,E.W+400,E.H*.9],PAL.mist[1],m,E.H*.5);E.wash([E.W*.1,-200,E.W,E.H*.5],PAL.mist[1],m*.7,E.H*.4)}}
});

/* print in reading order, so a new plate always inks over the one before it */
{const o=[...document.querySelectorAll('.ch')].map(c=>c.id);LAY.sort((p,q)=>o.indexOf(p.c)-o.indexOf(q.c)||p.a-q.a)}
