'use strict';
/* a slow, low tremor under the biggest moments: the fall, the Flood, Babel, the seals, the last battle. A few pixels, never a jolt */
{const QUAKE=[['rebellion',.35,.75,3],['flood',.3,.7,4],['babel',.45,.8,3],['seals',.35,.75,3],['arma',.3,.7,4]],cv=Q('#gl'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let x=0,y=0;
 if(cv&&!still)ON.scenes.push(()=>{let a=0;for(const [c,u,v,amp] of QUAKE){const s=START[c],n=document.getElementById(c);if(s==null||!n)continue;const L=parseFloat(getComputedStyle(n).getPropertyValue('--len'))||10,p=(S-s)/L;if(p>u-.08&&p<v+.08)a=Math.max(a,amp*ss(u-.08,u,p)*(1-ss(v,v+.08,p)))}
  const t=E.t;if(a<.05){if(x||y){x=y=0;cv.style.translate=''}return}
  x=a*(Math.sin(t*7.1)*.6+Math.sin(t*12.7+1.3)*.4);y=a*(Math.sin(t*8.3+.7)*.6+Math.sin(t*15.1)*.4)*.7;cv.style.translate=`${x.toFixed(2)}px ${y.toFixed(2)}px`})}
