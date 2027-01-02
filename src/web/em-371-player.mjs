import {params,state,output,motion,bars} from './physics/em-371.mjs';
export function attachPlayer(root){
 const p=params(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]');let frame=null,origin=null;
 function draw(){const s=state(Number(slider.value));slider.setAttribute('aria-valuetext',s.t.toFixed(2)+' t₀');root.querySelector('[data-motion]').innerHTML=motion(s);root.querySelector('[data-graph]').innerHTML=bars(s);root.querySelector('[data-state]').textContent=output(s);}
 function stop(){if(frame!==null)cancelAnimationFrame(frame);frame=null;origin=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 slider.addEventListener('input',()=>{stop();draw();});
 play.addEventListener('click',()=>{if(frame!==null){stop();return;}if(Number(slider.value)>=6){slider.value='0';draw();}const initial=Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');function tick(now){if(origin===null)origin=now;slider.value=String(Math.min(6,initial+6*(now-origin)/(1000*p.duration)));draw();if(Number(slider.value)>=6)stop();else frame=requestAnimationFrame(tick);}frame=requestAnimationFrame(tick);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);draw();return stop;
}
