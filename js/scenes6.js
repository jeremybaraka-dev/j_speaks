'use strict';
/* Part six: the plates, and the way back out of his eye. */
Object.assign(PAL,Object.fromEntries(Object.entries({
  news6:['#12100E','#D8D0BF'],cold6:['#0C1014','#B9C4C8'],sepia6:['#170F09','#DDBE92'],ash6:['#0E0D0C','#AFA79A'],money:['#0D130E','#CBD6BC'],warm6:['#1A120B','#E8D3AE'],night6:['#08090D','#9AA6B5'],eye6:['#0C0D12','#E5DECE'],cart6:['#17130E','#E6DAC0']
}).map(([k,v])=>[k,v.map(hex)])));
L('truth','bosses',-1.2,3.0,{i:1.2,pal:['#080707','#5F584D'].map(hex),con:1.25,cam:[[-1.2,.75,.4,1.1],[3,.85,.5,1.35]]});
L('piles','scribe',-.5,3.25,{i:.8,pal:PAL.cart6,con:1.15,cam:[[-.5,.5,.3,1.0],[3.2,.5,.7,1.05]]});
L('piles','marion',2.85,5.15,{i:.5,pal:PAL.ash6,con:1.2,cam:[[2.8,.5,.75,1.0],[5.1,.5,.9,1.1]]});
L('piles','bosses',4.6,6.9,{i:.5,o:.5,pal:PAL.cart6,con:1.15,cam:[[4.6,.5,.6,1.05],[6.9,.8,.5,1.4]]});
L('piles','pressr',13.0,15.15,{i:.6,pal:PAL.news6,con:1.2,cam:[[13,.5,.5,1.04],[15.1,.7,.6,1.2]]});
L('piles','conjur',14.75,18.6,{i:.5,pal:PAL.cart6,con:1.15,cam:[[14.7,.4,.5,1.04],[18.6,.65,.5,1.2]]});
L('wanting','switchb',-.5,3.5,{i:.5,pal:PAL.news6,con:1.2,cam:[[-.5,.5,.75,1.0],[3.5,.5,.45,1.05]]});
L('wanting','smokef',3.15,7.1,{i:.5,o:.5,pal:['#0B0B0F','#E4C79B'].map(hex),con:1.2,at:.66,f:[.05,.03,.02,.03],cam:[[3.1,.5,.5,.8],[7.1,.5,.5,.84]],m:[[3.1,.36,.2,1.0],[7.1,.4,.5,1.05]]});
L('wanting','switchb',12.3,14.6,{i:.6,pal:PAL.cold6,con:1.2,cam:[[12.3,.5,.4,1.0],[14.6,.5,.7,1.04]]});
L('wanting','pressr',14.2,18.4,{i:.5,pal:PAL.sepia6,con:1.2,cam:[[14.2,.35,.5,1.1],[18.4,.65,.5,1.2]]});
L('paidfor','pressr',-1.5,1.4,{i:0,o:.5,pal:PAL.sepia6,con:1.2,cam:[[-1.5,.62,.5,1.18],[1.4,.5,.4,1.25]]});
L('paidfor','lawyers',8.0,9.9,{i:.6,pal:PAL.warm6,con:1.15,cam:[[8,.4,.5,1.04],[9.9,.6,.5,1.16]]});
L('paidfor','daumab',9.45,11.2,{i:.5,pal:PAL.cart6,con:1.15,cam:[[9.4,.4,.5,1.04],[11.2,.6,.6,1.16]]});
L('paidfor','goya43',10.7,16,{i:.5,pal:PAL.ash6,con:1.15,cam:[[10.7,.5,.15,1.0],[16,.5,.8,1.04]]});
L('drawers','northw',-.5,2.5,{i:.5,o:.5,pal:PAL.warm6,con:1.2,cam:[[-.5,.5,.1,1.0],[2.5,.5,.5,1.1]]});
L('drawers','tonkin',9.5,11.4,{i:.6,pal:PAL.night6,con:1.2,cam:[[9.5,.6,.4,1.04],[11.4,.8,.45,1.4]]});
L('drawers','northw',10.95,13.2,{i:.5,pal:PAL.warm6,con:1.2,cam:[[10.9,.5,.5,1.1],[13.2,.4,.2,1.4]]});
L('drawers','carc3',12.7,18,{i:.5,pal:PAL.night6,con:1.15,cam:[[12.7,.5,.6,1.0],[18,.5,.3,1.04]]});
L('reallodge','carc3',-1.5,3.7,{i:0,o:.5,pal:PAL.night6,con:1.15,cam:[[-1.5,.5,.34,1.02],[3.7,.5,.65,1.06]]});
L('reallodge','lod3',10.5,12.4,{i:.6,pal:PAL.warm6,con:1.15,cam:[[10.5,.4,.5,1.04],[12.4,.6,.6,1.16]]});
L('reallodge','lod5',11.9,14.5,{i:.5,pal:PAL.cart6,con:1.15,cam:[[11.9,.6,.5,1.1],[14.5,.4,.6,1.04]]});
L('reallodge','bosses',14.0,18,{i:.5,pal:PAL.cart6,con:1.15,cam:[[14,.85,.5,1.5],[18,.5,.5,1.1]]});
L('money6','bankrun',-.5,2.4,{i:.5,pal:PAL.money,con:1.15,cam:[[-.5,.5,.2,1.0],[2.4,.5,.7,1.04]]});
L('money6','southsea',2.05,4.9,{i:.5,o:.5,pal:PAL.money,con:1.15,cam:[[2,.4,.4,1.04],[4.9,.6,.6,1.3]]});
L('money6','brains',11.1,13.2,{i:.6,pal:PAL.ash6,con:1.15,at:.72,f:[.04,.02,.04,.02],cam:[[11,.5,.2,.44],[13.2,.5,.6,.44]],m:[[11,.5,.2,1.0],[13.2,.5,.6,1.0]]});
L('money6','bigfish',12.8,18.2,{i:.5,pal:PAL.money,con:1.15,cam:[[12.8,.5,.5,1.02],[18.2,.4,.5,1.2]]});
L('howto','bigfish',-1.5,2.5,{i:0,o:.5,pal:PAL.money,con:1.15,cam:[[-1.5,.43,.5,1.16],[2.5,.6,.5,1.3]]});
L('howto','marion',8.2,10.3,{i:.6,pal:PAL.ash6,con:1.2,cam:[[8.2,.5,.9,1.05],[10.3,.5,.6,1.0]]});
L('howto','battle',9.75,14.6,{i:.5,pal:PAL.sepia6,cam:[[9.7,.4,.4,1.06],[14.6,.6,.6,1.25]]});
L('wrongp','goya43',-.5,3.5,{i:.5,pal:PAL.ash6,con:1.15,cam:[[-.5,.5,.75,1.04],[3.5,.5,.2,1.0]]});
L('wrongp','pressr',2.1,3.6,{i:.5,pal:PAL.news6,con:1.2,cam:[[2.1,.4,.5,1.06],[3.6,.6,.5,1.16]]});
L('wrongp','calm',3.2,4.9,{i:.5,pal:PAL.night6,cam:[[3.2,.5,.3,1.0],[4.9,.5,.6,1.04]]});
L('wrongp','sabb1',4.45,6.2,{i:.5,pal:PAL.sepia6,con:1.2,cam:[[4.4,.5,.4,1.0],[6.2,.5,.65,1.04]]});
L('wrongp','molay2',5.8,8.9,{i:.5,pal:PAL.ash6,con:1.15,cam:[[5.8,.5,.3,1.0],[8.9,.5,.6,1.06]]});
L('wrongp','works',8.35,14.2,{i:.5,pal:PAL.cart6,con:1.15,cam:[[8.3,.5,.4,1.0],[14.2,.5,.85,1.05]]});
L('yours','works',-1.5,1.0,{i:0,pal:PAL.cart6,con:1.15,cam:[[-1.5,.5,.8,1.04],[1,.5,.85,1.05]]});
L('yours','peer',.6,2.5,{i:.5,o:.5,pal:PAL.night6,cam:[[.6,.5,.6,1.0],[2.5,.5,.35,1.04]]});

[['truth',-.9,'#E5DECE'],['truth',.1,'#0B0A0A'],['piles',6.5,'#17130E'],['piles',7,'#E7DDC8'],['piles',12.9,'#E7DDC8'],['piles',13.4,'#12100E'],['wanting',2.9,'#12100E'],['wanting',3.4,'#0B0B0F'],['wanting',7,'#0B0B0F'],['paidfor',1.2,'#0D0C0B'],['drawers',2.2,'#1A120B'],['drawers',2.7,'#DED5C3'],['drawers',9.4,'#DED5C3'],['drawers',9.9,'#08090D'],['reallodge',3.6,'#0A0C10'],['money6',4.8,'#0B100C'],['howto',2.2,'#0D130E'],['howto',2.7,'#E4DCC9'],['howto',8.1,'#E4DCC9'],['howto',8.6,'#0E0D0C'],['yours',2.3,'#08090D'],['yours',2.8,'#0C0D12'],['yours',10,'#0C0D12'],['yours',11.8,'#0C0D12'],['yours',12.5,'#E5DECE'],['yours',13.0,'#E5DECE'],['hope',.4,'#0B0A0A'],['hope',8.6,'#0D0C0B'],['hope',9.3,'#E9DFC9'],['hope',10.0,'#E9DFC9'],['hope',10.6,'#0A0806'],['hope',40,'#0A0806']
].forEach(([c,s,h])=>BG.push({c,s,h:hex(h)}));
PALE2.push(['piles',6.7,13.1],['drawers',2.5,9.6],['howto',2.5,8.3],['yours',12.1,13.3],['hope',9.0,10.4]);
light('piles','#E7DDC8',6.6,13.3);light('drawers','#DED5C3',2.1,9.9);dark('reallodge','#0A0C10',3.3,11.0);dark('money6','#0B100C',4.5,11.6);light('howto','#E4DCC9',2.1,8.6);
addreel('wanting',6.75,12.8,7.2,1.12,'#0B0B0F',[['smokef',.35,.42,1.5,'sepia6'],['lawyers',.5,.5,1.06,'warm6'],['pressr',.55,.5,1.1,'news6'],['marion',.5,.72,1.5,'ash6']]);
addreel('paidfor',1.0,8.4,1.3,1.42,'#0D0C0B',[['frankst',.5,.2,2.0,'news6'],['scribe',.5,.5,1.06,'sepia6'],['lawyers',.5,.5,1.1,'warm6'],['goya43',.5,.4,1.15,'ash6']]);

/* back out through the eye */
const EB={v:1,o:0};
function eyePaint(s,X){const x=E.tex('peek'),W=E.W,H=E.H,sm=E.small,P=PAL.eye6,q=(s-2.4)/1.36-.12,n=FOUR6.length,[i,j,t]=hop(q,n,.3),v=mix(FOUR6[i][0],FOUR6[j][0],t),vv=Math.max(0,v),end=EB.o=ss(0,-1,v);EB.v=v;
  const k0=Math.max(W/PK.w,H/PK.h)*1.03,z=Math.exp(3.6*vv+.55*(1-end)*(vv<.01?1:ss(.0,.2,vv)*0+1)),k=k0*z,cx=sm?W*.5:mix(W*.7,W*.5,end),cy=mix(sm?H*.3:H*.46,H*(sm?.3:.385),end);let X0=cx-PK.lx*k,Y0=cy-PK.ly*k;X0=cl(X0,W-PK.w*k,0);Y0=cl(Y0,H-PK.h*k,0);EB.x=X0;EB.y=Y0;EB.k=k;
  veil(P[0],X);if(!x)return;E.plate(x,[X0,Y0,PK.w*k,PK.h*k],{ink:P[0],paper:P[1],a:X,r:1,k:1.2,b:.02})}
L('yours',null,2.1,10.6,{paint:eyePaint,need:['peek'],i:.6,o:.9,pal:PAL.eye6,solid:1});
FX.push(S=>{const R=S-START.reallodge,M=S-START.money6,n=E.small?180:360;if((R>3.7&&R<10.8)||(M>4.9&&M<11.4))E.slivers(0,n,0,[.92,.9,.84])});
{const o=[...document.querySelectorAll('.ch')].map(c=>c.id);LAY.sort((p,q)=>o.indexOf(p.c)-o.indexOf(q.c)||p.a-q.a)}

/* the last chapter: let there be light, the battle in heaven, and the dawn */
L('hope','light',1.3,4.9,{i:.8,o:.7,pal:PAL.night6,con:1.15,cam:[[1.3,.5,.55,1.02],[4.9,.5,.4,1.14]]});
L('hope','rise',5.2,7.0,{i:.7,o:.7,pal:PAL.night6,con:1.1,at:.66,f:[.05,.03,.02,.03],cam:[[5.2,.5,.5,.82],[7.0,.5,.5,.86]],m:[[5.2,.36,.2,1.0],[7.0,.4,.5,1.04]]});
/* the user's own picture: the light coming down, every hand raised to it. Shown whole on a phone, its bright middle on a wide screen */
L('hope','ascend',6.6,9.0,{i:.9,o:.6,pal:['#0E0A07','#F4E3C0'].map(hex),con:1.05,cam:[[6.6,.5,.24,1.0],[9.0,.5,.3,1.07]]});
