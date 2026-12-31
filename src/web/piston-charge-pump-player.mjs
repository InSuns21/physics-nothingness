import {pumpParams,pumpState,pumpMotion,pumpGraph,pumpOutput} from './physics/piston-charge-pump.mjs';
export function attachPistonChargePumpPlayer(root){
 const p=pumpParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),max=p.cycles*4-1;let timer=null;
 function draw(){const s=pumpState(p,Number(slider.value));slider.setAttribute('aria-valuetext','第 '+(s.n+1)+' 回 '+s.mode);root.querySelector('[data-motion]').innerHTML=pumpMotion(p,s);root.querySelector('[data-graph]').innerHTML=pumpGraph(p,s);root.querySelector('[data-state]').textContent=pumpOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 slider.addEventListener('input',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=max){slider.value='0';draw();}play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(max,Number(slider.value)+1));draw();if(Number(slider.value)>=max)stop();},1000*p.playSeconds/max);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
