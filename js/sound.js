'use strict';
/* Calm ambient music, made live in the browser: warm, slow chords that breathe in and out, a soft room around them,
   and now and then one quiet high note, like light on water. No piano, no voices, nothing loud. Nothing to download. */
const SND=(()=>{
  const LEVEL=.34,CH=[[146.83,220,277.18,329.63,440],[123.47,185,246.94,293.66,369.99],[98,146.83,196,246.94,369.99],[110,164.81,220,277.18,329.63]],STEP=16;
  let ctx=null,on=false,low=1,out=null,bus=null,timer=0,loop=0,k=0;
  function room(){const n=ctx.sampleRate*5,b=ctx.createBuffer(2,n,ctx.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)}const v=ctx.createConvolver();v.buffer=b;return v}
  function audio(){if(ctx)return;const A=window.AudioContext||window.webkitAudioContext;ctx=new A();out=ctx.createGain();out.gain.value=0;out.connect(ctx.destination);
    bus=ctx.createGain();const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1100;lp.Q.value=.3;const dry=ctx.createGain(),wet=ctx.createGain(),rv=room();dry.gain.value=.55;wet.gain.value=.75;bus.connect(lp);lp.connect(dry);lp.connect(rv);rv.connect(wet);dry.connect(out);wet.connect(out)}
  /* one chord: each note is two soft, slightly apart tones that swell in over six seconds and fade out over nine */
  function chord(){const T=ctx.currentTime,c=CH[k++%CH.length],end=T+STEP+9;
    c.forEach((f,i)=>[-3,3].forEach(det=>{const o=ctx.createOscillator(),g=ctx.createGain(),pan=ctx.createStereoPanner?ctx.createStereoPanner():null;o.type=i?'sine':'triangle';o.frequency.value=f;o.detune.value=det+(Math.random()-.5)*4;
      const v=(i?.05:.07)/(1+i*.25);g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(v,T+6);g.gain.setValueAtTime(v,T+STEP-1);g.gain.linearRampToValueAtTime(0,end);
      const lfo=ctx.createOscillator(),lg=ctx.createGain();lfo.frequency.value=.05+Math.random()*.06;lg.gain.value=v*.35;lfo.connect(lg);lg.connect(g.gain);
      o.connect(g);if(pan){pan.pan.value=(i/(c.length-1)-.5)*.8*(det>0?1:-1);g.connect(pan);pan.connect(bus)}else g.connect(bus);o.start(T);lfo.start(T);o.stop(end+.1);lfo.stop(end+.1)}));
    /* a single glint, two octaves up, very quiet, somewhere in the middle of the chord */
    const at=T+4+Math.random()*7,f=c[2+Math.floor(Math.random()*3)]*2,o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.018,at+.8);g.gain.setTargetAtTime(0,at+.9,1.8);o.connect(g);g.connect(bus);o.start(at);o.stop(at+9)}
  return{
    get on(){return on},get now(){return ctx?{state:ctx.state,chord:k}:null},
    set(v){on=v;clearTimeout(timer);if(v){audio();ctx.resume();out.gain.cancelScheduledValues(ctx.currentTime);out.gain.setTargetAtTime(LEVEL*low,ctx.currentTime,2.5);if(!loop){chord();loop=setInterval(()=>{if(on)chord()},STEP*1000)}}
      else if(ctx){out.gain.setTargetAtTime(0,ctx.currentTime,.8);timer=setTimeout(()=>{if(!on){clearInterval(loop);loop=0;ctx.suspend()}},4000)}},
    duck(v){low=v?.42:1;if(on&&ctx)out.gain.setTargetAtTime(LEVEL*low,ctx.currentTime,v?.5:1.4)},follow(){},strike(){},
    /* soft tones for the opening: a single note, or a slow warm chord. Only when the music is on */
    tone(fs,att=.012,len=2.6,v=.16){if(!on||!ctx)return;const T=ctx.currentTime,a=Math.max(att,.25);
      fs.forEach((f,i)=>[[1,1],[2,.15]].forEach(([h,m])=>{const o=ctx.createOscillator(),g=ctx.createGain(),t0=T+i*.09;o.frequency.value=f*h;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v*m*.6,t0+a);g.gain.setTargetAtTime(0,t0+a,len/(3+h));o.connect(g);g.connect(bus);o.start(t0);o.stop(t0+a+len*2)}))},
    /* a plucked gut string, for the scene where you pluck it yourself */
    note(f){if(!on||!ctx)return;const T=ctx.currentTime,sr=ctx.sampleRate,N=Math.round(sr/f),len=Math.round(sr*3.2),b=ctx.createBuffer(1,len,sr),d=b.getChannelData(0);for(let i=0;i<N;i++)d[i]=(Math.random()*2-1)*.6;for(let q=0;q<4;q++)for(let i=1;i<N;i++)d[i]=(d[i]+d[i-1])/2;for(let i=N;i<len;i++)d[i]=(d[i-N]+d[Math.max(0,i-N+1)])*.4985;const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;g.gain.value=.5;s.connect(g);g.connect(bus);s.start(T)}
  }})();
