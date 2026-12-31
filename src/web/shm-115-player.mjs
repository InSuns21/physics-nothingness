import {params,state,output,motion,graph} from './physics/shm-115.mjs';
export function attachPlayer(root){
 const p=params(JSON.parse(root.dataset.animation)),time=root.querySelector('[data-time]'),mass=root.querySelector('[data-mass]'),play=root.querySelector('[data-play]');let frame=null,start=null,from=0;
 function draw(){const f=Number(time.value),s=state(p,f,Number(mass.value));time.setAttribute('aria-valuetext',s.t.toFixed(2)+' 秒');mass.setAttribute('aria-valuetext',s.M.toFixed(2)+' kg');root.querySelector('[data-motion]').innerHTML=motion(p,s);root.querySelector('[data-graph]').innerHTML=graph(p,s,f);root.querySelector('[data-state]').textContent=output(s);}
 function stop(){if(frame!==null)cancelAnimationFrame(frame);frame=null;start=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function tick(now){if(start===null)start=now;const T=state(p,0,Number(mass.value)).T,f=Math.min(1,from+(now-start)/(1000*T));time.value=String(f);draw();if(f>=1)stop();else frame=requestAnimationFrame(tick);}
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();time.value='0';mass.value=String(p.M);draw();});
 for(const el of [time,mass])el.addEventListener('input',()=>{stop();draw();});
 play.addEventListener('click',()=>{if(frame!==null){stop();return;}if(Number(time.value)>=1)time.value='0';from=Number(time.value);play.textContent='停止';play.setAttribute('aria-pressed','true');frame=requestAnimationFrame(tick);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);draw();return stop;
}
