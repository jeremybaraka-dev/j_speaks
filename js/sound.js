'use strict';
/* Calm ambient music: soft, slow chords, recorded once into one quiet file that loops (snd/ambient.mp3).
   Playing a file costs the page almost nothing, so the music stays clean even while the pictures are drawing.
   The small tones (the opening, the string you pluck) are made in the browser only when they sound. */
const SND=(()=>{
  let el=null,on=false,ctx=null,fade=0,goal=0,vol=0;
  function file(){if(el)return;el=new Audio('snd/ambient.mp3');el.loop=true;el.preload='auto';el.volume=0}
  function ease(){clearInterval(fade);fade=setInterval(()=>{vol+=(goal-vol)*.06;if(Math.abs(goal-vol)<.01)vol=goal;try{el.volume=vol}catch(e){}if(vol===goal){clearInterval(fade);if(!on)el.pause()}},60)}
  function audio(){if(ctx)return;const A=window.AudioContext||window.webkitAudioContext;ctx=new A()}
  return{
    get on(){return on},get now(){return el?{t:el.currentTime,paused:el.paused,vol:el.volume}:null},
    set(v){on=v;file();if(v){goal=1;el.play().catch(()=>{});audio();ctx.resume()}else goal=0;ease()},
    duck(){},follow(){},strike(){},
    /* soft tones for the opening: a single note, or a slow warm chord. Only when the music is on */
    tone(fs,att=.012,len=2.6,v=.16){if(!on||!ctx)return;const T=ctx.currentTime,a=Math.max(att,.25);
      fs.forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),t0=T+i*.09;o.frequency.value=f;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v*.5,t0+a);g.gain.setTargetAtTime(0,t0+a,len/4);o.connect(g);g.connect(ctx.destination);o.start(t0);o.stop(t0+a+len*2)})},
    /* a plucked gut string, for the scene where you pluck it yourself */
    note(f){if(!on||!ctx)return;const T=ctx.currentTime,sr=ctx.sampleRate,N=Math.round(sr/f),len=Math.round(sr*3.2),b=ctx.createBuffer(1,len,sr),d=b.getChannelData(0);for(let i=0;i<N;i++)d[i]=(Math.random()*2-1)*.6;for(let q=0;q<4;q++)for(let i=1;i<N;i++)d[i]=(d[i]+d[i-1])/2;for(let i=N;i<len;i++)d[i]=(d[i-N]+d[Math.max(0,i-N+1)])*.4985;const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;g.gain.value=.4;s.connect(g);g.connect(ctx.destination);s.start(T)}
  }})();
