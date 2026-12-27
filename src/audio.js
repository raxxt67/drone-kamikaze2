import {save} from './save.js';
let c,out,amb,mg,mf,o=[],wg,noise;
export function initAudio(){if(c)return c.resume();c=new AudioContext();out=c.createGain();out.connect(c.destination);
 noise=c.createBuffer(1,c.sampleRate*2,c.sampleRate);noise.getChannelData(0).forEach((_,i,a)=>a[i]=Math.random()*2-1);
 const loop=f=>{const s=c.createBufferSource(),l=c.createBiquadFilter(),g=c.createGain();s.buffer=noise;s.loop=true;l.frequency.value=f;g.gain.value=0;s.connect(l).connect(g).connect(out);s.start();return g};
 amb=loop(240);wg=loop(1400);mf=c.createBiquadFilter();mg=c.createGain();mg.gain.value=0;mf.connect(mg).connect(out);
 o=[1,1.013,2.01].map(()=>{const x=c.createOscillator();x.type='sawtooth';x.connect(mf);x.start();return x});motor(false)}
export function motor(on,thr=0,speed=0){if(!c)return;const t=c.currentTime,f=110+thr*230+speed*5;
 [1,1.013,2.01].forEach((m,i)=>o[i].frequency.setTargetAtTime(f*m,t,.06));mf.frequency.setTargetAtTime(900+thr*3000,t,.1);
 mg.gain.setTargetAtTime(on?(.05+thr*.07)*save.effects:0,t,.08);wg.gain.setTargetAtTime(on?Math.min(speed/25,1)*.3*save.effects:0,t,.2);
 out.gain.value=save.master;amb.gain.value=save.ambience*.25}
export function beep(f,at=0,len=.09){if(!c)return;const x=c.createOscillator(),g=c.createGain(),t=c.currentTime+at;x.frequency.value=f;g.gain.value=.15*save.effects;x.connect(g).connect(out);x.start(t);x.stop(t+len)}
export function burst(vol=1,freq=900,len=1.2){if(!c)return;const s=c.createBufferSource(),l=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime;s.buffer=noise;l.frequency.value=freq;
 g.gain.setValueAtTime(vol*save.effects,t);g.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(l).connect(g).connect(out);s.start(t);s.stop(t+len)}
