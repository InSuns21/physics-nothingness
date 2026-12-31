import {rotatingParams,rotatingGraphic,rotatingGraph,rotatingOutput,roughGraphic} from './physics/rotating-spring.mjs';
export function attachRotatingSpringPlayer(root){
 const p=rotatingParams(JSON.parse(root.dataset.animation)),q=s=>root.querySelector(s),slider=q('[data-time]'),play=q('[data-play]');let timer=null;
 const draw=()=>{const u=Number(slider.value);q('[data-rotating-motion]').innerHTML=rotatingGraphic(p,u);q('[data-rotating-graph]').innerHTML=rotatingGraph(p,u);q('[data-state]').textContent=rotatingOutput(p,u);if(p.rough)q('[data-rough-motion]').innerHTML=roughGraphic(p.rough,u*p.duration);};
 const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');};
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';draw();const start=performance.now()-1000*p.duration*Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=1)stop();},40);});
 q('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
