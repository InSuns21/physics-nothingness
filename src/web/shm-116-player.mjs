import {params,model,state,output,motion,graph} from './physics/shm-116.mjs';
export function attachPlayer(root){
 const p=params(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),N=root.querySelector('[data-normal]');let q=model(p),frame=null,start=null,from=0;
 function draw(){const t=Number(slider.value)*2*q.T,s=state(q,t);slider.setAttribute('aria-valuetext',t.toFixed(3)+' 秒');root.querySelector('[data-motion]').innerHTML=motion(q,s);root.querySelector('[data-graph]').innerHTML=graph(q,s);root.querySelector('[data-state]').textContent=output(q,s);}
 function stop(){if(frame!==null)cancelAnimationFrame(frame);frame=null;start=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function tick(now){if(start===null)start=now;const f=Math.min(1,from+(now-start)/(p.duration*1000));slider.value=String(f);draw();if(f>=1)stop();else frame=requestAnimationFrame(tick);}
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();N.value=String(p.N);q=model(p);slider.value='0';draw();});
 slider.addEventListener('input',()=>{stop();draw();});
 N.addEventListener('change',()=>{stop();q=model(p,Number(N.value));slider.value='0';draw();});
 play.addEventListener('click',()=>{if(frame!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';from=Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');frame=requestAnimationFrame(tick);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);draw();return stop;
}
