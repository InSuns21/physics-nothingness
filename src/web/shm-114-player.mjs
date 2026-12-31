import {params,critical,state,output,motion,graph} from './physics/shm-114.mjs';
export function attachPlayer(root){
 const p=params(JSON.parse(root.dataset.animation)),time=root.querySelector('[data-time]'),height=root.querySelector('[data-height]'),mode=root.querySelector('[data-restitution]'),play=root.querySelector('[data-play]');let frame=null,start=null,from=0;
 function draw(){const s=state(p,Number(time.value),Number(height.value),Number(mode.value));time.setAttribute('aria-valuetext',s.t.toFixed(2)+' 秒');height.setAttribute('aria-valuetext',s.h.toFixed(2)+' m');root.querySelector('[data-motion]').innerHTML=motion(p,s);root.querySelector('[data-graph]').innerHTML=graph(p,s);root.querySelector('[data-state]').textContent=output(s);}
 function stop(){if(frame!==null)cancelAnimationFrame(frame);frame=null;start=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function tick(now){if(start===null)start=now;const f=Math.min(1,from+(now-start)/(p.duration*1000));time.value=String(f);draw();if(f>=1)stop();else frame=requestAnimationFrame(tick);}
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();time.value='0';height.value=String(p.h/critical(p));mode.value='0';draw();});
 for(const control of [time,height,mode])control.addEventListener(control===mode?'change':'input',()=>{stop();draw();});
 play.addEventListener('click',()=>{if(frame!==null){stop();return;}if(Number(time.value)>=1)time.value='0';from=Number(time.value);play.textContent='停止';play.setAttribute('aria-pressed','true');frame=requestAnimationFrame(tick);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);draw();return stop;
}
