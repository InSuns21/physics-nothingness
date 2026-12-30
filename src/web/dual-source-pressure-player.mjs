import {dualParams,dualGraphic,dualGraph,dualOutput} from './physics/dual-source-pressure.mjs';
export function attachDualPlayer(root){
 const p=dualParams(JSON.parse(root.dataset.animation)),phase=root.querySelector('[data-time]'),x=root.querySelector('[data-dual-position]'),lag=root.querySelector('[data-dual-lag]'),ratio=root.querySelector('[data-dual-ratio]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-dual-graphic]'),graph=root.querySelector('[data-dual-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const args=[p,Number(x.value),Number(phase.value),Number(lag.value),Number(ratio.value)];graphic.innerHTML=dualGraphic(...args);graph.innerHTML=dualGraph(...args);out.textContent=dualOutput(...args);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(phase.value)>=1)phase.value='0';draw();const start=performance.now()-1000*p.duration*Number(phase.value);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{phase.value=String(Math.min(1,(performance.now()-start)/(1000*p.duration)));draw();if(Number(phase.value)>=1)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();phase.value='0';draw();});
 for(const el of [phase,x,lag])el.addEventListener('input',()=>{stop();draw();});ratio.addEventListener('change',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
