'use strict';
/* Part four: where every plate sits, and the few scenes that need a camera or a light of their own. */
Object.assign(PAL,Object.fromEntries(Object.entries({
  dry:['#1A120A','#E3C597'],night4:['#0A0E16','#A9B4BF'],rome:['#140806','#E2A06C'],cops:['#1B0E06','#D99A62'],crus:['#0E0B0A','#C9B79E'],jeru:['#17120C','#DFCBA4'],monk:['#14110D','#E2D4B8'],stake:['#120907','#D6A888'],ships:['#060A10','#93A8B6'],
  stone4:['#17171A','#E6E1D4'],floor:['#1B1712','#E6DCC6'],scot:['#14160F','#D9D6BC'],lamp4:['#0A0704','#EDC68C'],forest:['#0B1010','#B3C0B4'],kings:['#12101A','#CFC6D2'],vlad4:['#160604','#E0A892'],rose4:['#1C0B0D','#E9CDBD'],
  east:['#17100A','#E6C595'],wall4:['#0C0A08','#CBB28C'],wheels:['#171310','#E9DCC8'],royal:['#14120E','#E2D2AE'],tyler:['#0D0D12','#C4BEB4'],lodge4:['#1A120C','#E9D6B2'],grave4:['#0B0C10','#B6B4AC'],steps4:['#0B0E1A','#AAB2C8'],prof:['#15130F','#DDD0B4'],
  bolt:['#080A12','#A3AEC6'],witch4:['#10100C','#D5CDAE'],sabb:['#0D0B10','#BCB2AC'],heav:['#0B0D15','#F3EBD6']
}).map(([k,v])=>[k,v.map(hex)])));

/* plain plates ------------------------------------------------------------------------------------------------ */
L('four','titus',-1.2,3.0,{i:1.2,pal:['#0C0807','#B98A5E'].map(hex),con:1.25,cam:[[-1.2,.5,.3,1.04],[3,.75,.6,1.2]]});
L('essene','deadsea',-.5,3.05,{i:.9,pal:PAL.dry,con:1.2,cam:[[-.5,.5,.3,1.02],[3,.55,.6,1.2]]});
L('essene','saba',2.6,4.75,{i:.6,pal:PAL.dry,con:1.2,cam:[[2.6,.4,.4,1.04],[4.7,.55,.6,1.16]]});
L('essene','saba',11.4,13.1,{i:.6,pal:PAL.dry,con:1.2,cam:[[11.4,.5,.5,1.2],[13.1,.5,.4,1.05]]});
L('essene','deadsea',12.65,14.3,{i:.5,pal:PAL.night4,con:1.2,cam:[[12.6,.5,.4,1.1],[14.3,.5,.6,1.24]]});
L('essene','titus',13.85,15.5,{i:.5,pal:PAL.rome,con:1.15,cam:[[13.8,.4,.4,1.06],[15.5,.7,.5,1.2]]});
L('essene','deadsea',15.0,16.95,{i:.5,pal:PAL.cops,con:1.2,cam:[[15,.5,.55,1.3],[16.9,.48,.6,1.7]]});
L('essene','jerus',23.0,26.0,{i:.6,pal:PAL.jeru,con:1.2,cam:[[23,.5,.5,1.1],[26,.5,.4,1.2]]});
L('temple','george',-.5,2.0,{i:.8,pal:PAL.crus,cam:[[-.5,.5,.2,1.0],[2,.5,.7,1.04]]});
L('temple','jerus',1.6,3.2,{i:.5,pal:PAL.jeru,con:1.2,cam:[[1.6,.5,.3,1.1],[3.2,.48,.42,1.5]]});
L('temple','templej',2.75,4.6,{i:.5,pal:PAL.jeru,con:1.2,cam:[[2.7,.5,.4,1.04],[4.6,.5,.6,1.2]]});
L('temple','bernard',11.65,13.3,{i:.6,o:.5,pal:PAL.monk,at:.72,f:[.04,.02,.04,.02],cam:[[11.6,.5,.2,.42],[13.3,.5,.5,.42]],m:[[11.6,.5,.2,1.0],[13.3,.5,.5,1.0]]});
L('temple','idyl3',12.85,14.5,{i:.5,pal:PAL.forest,cam:[[12.8,.5,.4,1.0],[14.5,.5,.7,1.03]]});
L('temple','scribe',14.0,15.6,{i:.5,pal:PAL.monk,con:1.15,cam:[[14,.5,.4,1.0],[15.6,.5,.7,1.03]]});
L('temple','carc14',15.15,16.95,{i:.5,pal:PAL.stake,con:1.15,cam:[[15.1,.4,.3,1.04],[16.9,.6,.7,1.14]]});
L('temple','carc3',16.45,18.1,{i:.5,pal:PAL.wall4,con:1.15,cam:[[16.4,.5,.3,1.0],[18.1,.5,.6,1.04]]});
L('temple','molay2',17.65,19.3,{i:.5,pal:PAL.stake,con:1.15,cam:[[17.6,.5,.3,1.0],[19.3,.5,.6,1.03]]});
L('temple','calm',18.85,20.5,{i:.5,pal:PAL.ships,cam:[[18.8,.5,.3,1.0],[20.5,.5,.6,1.04]]});
L('temple','scribe',20.05,21.65,{i:.5,pal:PAL.monk,con:1.15,cam:[[20,.6,.2,1.2],[21.6,.5,.4,1.05]]});
L('temple','chfac',21.2,26,{i:.6,pal:PAL.stone4,con:1.3,cam:[[21.2,.5,.98,1.0],[26,.5,.55,1.0]]});
L('chartres','chfac',-1.5,3.2,{i:0,pal:PAL.stone4,con:1.3,cam:[[-1.5,.5,.6,1.0],[3.2,.5,.08,1.0]]});
L('chartres','chsta',2.75,5.35,{i:.5,pal:PAL.stone4,con:1.2,cam:[[2.7,.5,.2,1.0],[5.3,.5,.5,1.02]]});
L('chartres','chchoir',4.9,7.1,{i:.5,pal:PAL.stone4,con:1.2,cam:[[4.9,.5,.2,1.0],[7.1,.5,.85,1.05]]});
L('chartres','maze',14.55,16.15,{i:.5,pal:PAL.floor,con:1.2,cam:[[14.5,.492,.487,2.4],[16.1,.49,.5,1.1]]});
L('chartres','chcut',15.75,17.35,{i:.5,pal:PAL.stone4,con:1.3,cam:[[15.7,.3,.7,1.3],[17.3,.7,.8,1.4]]});
L('chartres','battle',16.95,22.5,{i:.5,pal:PAL.crus,cam:[[16.9,.4,.4,1.06],[22.5,.6,.6,1.2]]});
L('rosslyn','battle',-1.5,2.0,{i:0,pal:PAL.crus,cam:[[-1.5,.5,.5,1.1],[2,.65,.6,1.22]]});
L('rosslyn','rosn',1.6,4.95,{i:.5,pal:PAL.scot,con:1.2,cam:[[1.6,.5,.1,1.0],[4.9,.5,.8,1.04]]});
L('rosslyn','rosn',16.8,20.3,{i:.6,pal:PAL.scot,con:1.2,cam:[[16.8,.5,.8,1.04],[20.3,.5,.3,1.0]]});
L('grail','idyl3',-.5,4.6,{i:.8,o:.5,pal:PAL.forest,cam:[[-.5,.5,.1,1.0],[4.6,.5,.85,1.05]]});
L('grail','chsta',11.4,14.6,{i:.6,o:.5,pal:PAL.kings,con:1.2,cam:[[11.4,.5,.25,1.0],[14.6,.5,.5,1.04]]});
L('grail','vlad',18.3,20.1,{i:.5,pal:PAL.vlad4,con:1.2,at:.7,f:[.04,.03,.04,.03],cam:[[18.3,.5,.2,.5],[20.1,.5,.8,.5]],m:[[18.3,.5,.3,1.0],[20.1,.5,.6,1.0]]});
L('grail','sumbon',19.65,24,{i:.5,pal:PAL.rose4,cam:[[19.6,.5,.2,1.02],[24,.5,.5,1.1]]});
L('cross','sumbon',-1.5,1.95,{i:0,pal:PAL.rose4,cam:[[-1.5,.5,.45,1.08],[1.9,.5,.6,1.16]]});
L('cross','jerus',1.5,3.15,{i:.5,pal:PAL.east,con:1.2,cam:[[1.5,.4,.4,1.2],[3.1,.6,.5,1.1]]});
L('cross','geheim2',2.7,4.7,{i:.5,pal:PAL.wheels,con:1.15,at:.72,f:[.04,.03,.04,.03],cam:[[2.7,.5,.2,.46],[4.7,.5,.5,.46]],m:[[2.7,.5,.3,1.0],[4.7,.5,.5,1.0]]});
L('cross','carc7',9.45,11.7,{i:.5,pal:PAL.wall4,con:1.15,cam:[[9.4,.5,.3,1.0],[11.7,.5,.6,1.06]]});
L('cross','rosetem',16.9,18.6,{i:.5,pal:PAL.wheels,con:1.2,cam:[[16.9,.5,.3,1.0],[18.6,.5,.6,1.04]]});
L('cross','sprat',18.1,19.8,{i:.5,pal:PAL.royal,con:1.15,cam:[[18.1,.5,.2,1.0],[19.8,.5,.6,1.03]]});
L('cross','hnight',19.35,24,{i:.5,pal:PAL.tyler,cam:[[19.3,.5,.25,1.0],[24,.5,.7,1.04]]});
L('lodge','hnight',-1.5,2.6,{i:0,o:.6,pal:PAL.tyler,cam:[[-1.5,.5,.6,1.03],[2.6,.45,.85,1.1]]});
L('lodge','lod2',14.0,15.75,{i:.5,pal:PAL.lodge4,con:1.15,cam:[[14,.4,.5,1.04],[15.7,.6,.6,1.14]]});
L('lodge','lod3',15.3,17.5,{i:.5,pal:PAL.lodge4,con:1.15,cam:[[15.3,.5,.4,1.04],[17.5,.5,.75,1.4]]});
L('lodge','lod4',21.6,23.9,{i:.5,pal:PAL.grave4,con:1.15,cam:[[21.6,.4,.5,1.04],[23.9,.55,.6,1.2]]});
L('lodge','lod6',32.3,34.0,{i:.5,pal:PAL.lodge4,con:1.15,cam:[[32.3,.6,.5,1.14],[34,.45,.5,1.04]]});
L('lodge','lod5',33.5,35.4,{i:.5,pal:PAL.lodge4,con:1.15,cam:[[33.5,.4,.5,1.1],[35.4,.6,.6,1.24]]});
L('lodge','lod2',39.1,45,{i:.5,pal:PAL.lodge4,con:1.15,cam:[[39.1,.6,.5,1.3],[45,.4,.5,1.04]]});
L('stair','lod2',-1.5,2.4,{i:0,o:.5,pal:PAL.lodge4,con:1.15,cam:[[-1.5,.45,.5,1.08],[2.4,.4,.45,1.2]]});
L('stair','carc7',15.2,17.0,{i:.5,pal:PAL.steps4,con:1.15,cam:[[15.2,.5,.7,1.0],[17,.5,.3,1.04]]});
L('stair','weis',16.45,20.3,{i:.5,pal:PAL.prof,at:.72,f:[.04,.03,.04,.03],cam:[[16.4,.5,.1,.46],[20.3,.5,.4,.46]],m:[[16.4,.5,.2,1.0],[20.3,.5,.5,1.0]]});
L('illum','weis',-1.5,3.6,{i:0,o:.5,pal:PAL.prof,at:.72,f:[.04,.03,.04,.03],cam:[[-1.5,.5,.32,.46],[3.6,.5,.6,.48]],m:[[-1.5,.5,.4,1.0],[3.6,.5,.6,1.0]]});
L('illum','weis',7.35,9.1,{i:.5,o:.4,pal:PAL.prof,con:1.1,at:.72,f:[.04,.03,.04,.03],cam:[[7.3,.5,.3,.46],[9.1,.5,.35,.5]],m:[[7.3,.5,.3,1.0],[9.1,.5,.4,1.2]]});
L('illum','city',14.3,16.2,{i:.5,pal:PAL.bolt,cam:[[14.3,.5,.3,1.0],[16.2,.5,.5,1.03]]});
L('illum','lod3',15.75,17.4,{i:.5,pal:PAL.grave4,con:1.15,cam:[[15.7,.4,.4,1.1],[17.4,.6,.5,1.2]]});
L('illum','carc4',16.95,18.6,{i:.5,pal:PAL.wall4,con:1.15,cam:[[16.9,.5,.3,1.0],[18.6,.5,.6,1.03]]});
L('illum','durwit',18.15,22.2,{i:.5,pal:PAL.witch4,con:1.15,at:.72,f:[.04,.02,.04,.02],cam:[[18.1,.5,.05,.42],[22.2,.5,.4,.42]],m:[[18.1,.5,.05,1.0],[22.2,.5,.3,1.0]]});
L('coven','durwit',-1.5,2.05,{i:0,pal:PAL.witch4,con:1.15,at:.72,f:[.04,.02,.04,.02],cam:[[-1.5,.5,.35,.42],[2,.5,.9,.42]],m:[[-1.5,.5,.3,1.0],[2,.5,.6,1.0]]});
L('coven','sabb1',1.6,3.75,{i:.5,o:.4,pal:PAL.sabb,con:1.2,cam:[[1.6,.5,.3,1.0],[3.7,.5,.6,1.03]]});
L('coven','sabb1',8.35,10.3,{i:.5,pal:PAL.sabb,con:1.2,cam:[[8.3,.5,.7,1.06],[10.3,.5,.4,1.0]]});
L('coven','carc4',9.8,13.9,{i:.5,pal:PAL.wall4,con:1.15,cam:[[9.8,.5,.2,1.0],[13.9,.5,.5,1.04]]});
L('rung','carc4',-1.5,2.4,{i:0,o:.5,pal:PAL.wall4,con:1.15,cam:[[-1.5,.5,.35,1.0],[2.4,.5,.75,1.06]]});
L('rung','rosa',14.1,16.2,{i:.6,o:.5,pal:PAL.heav,con:1.2,f:[.1,.08,.1,.08],at:.7,cam:[[14.1,.5,.45,.6],[16.2,.5,.45,.66]],m:[[14.1,.5,.45,1.0],[16.2,.5,.45,1.06]]});

[['four',-.9,'#E5DECE'],['four',.1,'#17120C'],['essene',4.3,'#1A120A'],['essene',4.8,'#EADFC6'],['essene',11.3,'#EADFC6'],['essene',11.8,'#1A120A'],['essene',16.4,'#1B0E06'],['essene',17,'#E2B07A'],['essene',23,'#E2B07A'],['essene',23.5,'#17120C'],['temple',4.4,'#17120C'],['temple',5,'#100B07'],['temple',11.5,'#100B07'],['temple',21,'#14110D'],['temple',21.6,'#E6E1D4'],['chartres',6.6,'#E6E1D4'],['chartres',14.6,'#E6DCC6'],['chartres',17.2,'#0E0B0A'],['rosslyn',4.5,'#0A0704'],['rosslyn',16.6,'#08090E'],
 ['grail',0,'#0B1010'],['grail',4.6,'#0B0A10'],['grail',18,'#120607'],['grail',19.5,'#120607'],['grail',20.1,'#E9CDBD'],['cross',1.4,'#E9CDBD'],['cross',2.6,'#E9DCC8'],['cross',9.3,'#E9DCC8'],['cross',9.9,'#0C0A08'],['cross',16.8,'#0B0D16'],['cross',17.4,'#E9DCC8'],['cross',19.2,'#E2D2AE'],['cross',19.8,'#0D0D12'],['lodge',13.6,'#050403'],['lodge',14.3,'#E9D6B2'],['lodge',21.4,'#E9DEC6'],['lodge',22,'#0B0C10'],['lodge',23.3,'#0B0C10'],['lodge',23.9,'#E4DBC6'],['lodge',43,'#E9D6B2'],
 ['stair',1.9,'#E9D6B2'],['stair',2.5,'#0B0E1A'],['stair',16.4,'#0B0E1A'],['stair',17,'#15130F'],['illum',3.2,'#15130F'],['illum',3.7,'#E2D8C0'],['illum',7.3,'#E2D8C0'],['illum',7.8,'#15130F'],['illum',9,'#0C0E14'],['illum',17.8,'#10100C'],['coven',1.8,'#10100C'],['coven',3.4,'#0D0B10'],['rung',2,'#0C0A08'],['rung',2.5,'#0A0B14'],['rung',17.2,'#05060B'],['rung',18.4,'#05060B'],['rung',19.1,'#E5DECE']
].forEach(([c,s,h])=>BG.push({c,s,h:hex(h)}));
PALE2.push(['essene',4.5,11.6],['essene',16.7,23.3],['temple',21.3,30],['chartres',-.2,16.9],['grail',19.9,30],['cross',-.2,9.6],['cross',17.1,19.5],['lodge',14,21.7],['lodge',23.6,50],['stair',-.2,2.2],['illum',3.4,7.6],['rung',18.8,99]);

/* grounds for the drawn scenes */
light('essene','#EADFC6',4.35,11.75);light('essene','#E2B07A',16.45,23.4);dark('temple','#100B07',4.25,12.0);light('chartres','#E6DCC6',6.65,14.9);dark('rosslyn','#08090E',13.75,17.2);dark('grail','#0B0A10',4.2,11.8);dark('grail','#0C080C',14.2,18.7);
light('cross','#EADFCB',4.3,9.8);dark('cross','#0B0D16',11.2,17.3);light('lodge','#E9DEC6',17.05,22.0);light('lodge','#E4DBC6',23.4,32.7);light('lodge','#E9DEC6',35.0,39.5);dark('stair','#0B0E1A',2.0,15.6);light('illum','#E2D8C0',3.15,7.8);dark('illum','#0C0E14',8.7,14.7);dark('coven','#0D0B10',3.25,8.8);dark('rung','#0A0B14',1.95,14.6);dark('rung','#05060B',15.75,18.95);

/* the first night: what you can see through a blindfold, and then all of it */
const NT={q:-9,i:-1,f:0};
function nightPaint(s,X){const q=NT.q=(s-2.5)/1.58-.1,N=NIGHT.length;veil(hex('#050403'),X);const i=NT.i=q<-.35||q>N-.2?-1:cl(Math.round(q-.02),0,N-1),lit=ss(5.55,5.75,q),k=E.tex(lit>0?'lod2':NIGHT[cl(i,0,N-1)][0]);E.tex('lod2');if(!k)return;const W=E.W,H=E.H,sm=E.small;
  const see=lit>0?1:NIGHT[cl(i,0,N-1)][1],r=full(k,1.06+.05*cl(q/6),.5+.05*Math.sin(q*1.3),.5);
  if(lit<1){const y=H*((sm?.5:.93)+.01*Math.sin(E.t*.9)),a=see*4;if(a>0)E.plate(k,r,{ink:PAL.lamp4[0],paper:PAL.lamp4[1],a:X*(1-lit),r:1,k:1.1,lamp:[W*(sm?.5:.66),y,Math.max(W,H)*.34,a],lit:0})}
  if(lit>0){const g=1+.9*(1-ss(5.75,6.3,q));E.plate(k,r,{ink:PAL.lodge4[0],paper:PAL.lodge4[1].map(v=>Math.min(1,v*g)),a:X*lit,r:1,k:1.12,b:.35*(1-ss(5.75,6.3,q))})}NT.lit=lit}
L('lodge',null,2.1,14.6,{paint:nightPaint,need:['lod1','lod2'],i:.6,pal:[hex('#050403'),PAL.lodge4[1]],solid:1});

/* by lamplight at Rosslyn */
const RK={x:0,y:0,tx:0,ty:0,user:0,i:-1,u:0,t:0,r:[0,0,1,1],lit:SEEK.map(()=>0)};
function seekPaint(s,X){const x=E.tex('rospil'),W=E.W,H=E.H,sm=E.small,dt=Math.min(.1,E.t-RK.t);RK.t=E.t;veil(hex('#060403'),X);const a=s-4.7,q=a/1.22-.15,n=SEEK.length;if(E.t>RK.u)RK.i=q<-.3||q>n-.35?-1:cl(Math.round(q),0,n-1);if(!x)return;const r=RK.r=sm?tall(x,W*.5,H*.33,Math.max(H*.66,W*1.02*x.h/x.w)):tall(x,W*.69,H*.5,H*1.02);
  const p=SEEK[Math.max(0,RK.i)];if(E.t>RK.user){RK.tx=cl(r[0]+p[0]*r[2],28,W-34)+Math.sin(E.t*.7)*14;RK.ty=r[1]+p[1]*r[3]+Math.cos(E.t*.9)*12}const k=1-Math.exp(-dt*5);RK.x+=(RK.tx-RK.x)*k;RK.y+=(RK.ty-RK.y)*k;const fl=1+(E.quiet?0:.04*Math.sin(E.t*9)+.03*Math.sin(E.t*21)),end=ss(7,7.5,a);
  E.plate(x,r,{ink:PAL.lamp4[0],paper:PAL.lamp4[1],a:X,r:1,k:1.15,f:[.06,.04,.06,.04],lamp:[RK.x,RK.y,(sm?H*.2:H*.36)*fl*(1+end*2.5),1.1],lit:.07+.5*end})}
L('rosslyn',null,4.6,14.0,{paint:seekPaint,need:['rospil'],i:.6,o:.4,pal:PAL.lamp4,solid:1});

FX.push(S=>{const R=S-START.rosslyn,G4=S-START.grail,C=S-START.cross,I=S-START.illum,V=S-START.coven,K=S-START.rung,n=E.small?220:460;
  if((R>14.2&&R<17)||(G4>4.6&&G4<11.6)||(C>11.6&&C<17)||(I>9.1&&I<14.5)||(V>3.6&&V<8.6)||(K>2.3&&K<14.4)||(K>16&&K<18.8))E.slivers(0,n,0,[.92,.9,.84])});

{const o=[...document.querySelectorAll('.ch')].map(c=>c.id);LAY.sort((p,q)=>o.indexOf(p.c)-o.indexOf(q.c)||p.a-q.a)}
