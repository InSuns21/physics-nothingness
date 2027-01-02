import {blockParams,blockMotion,blockGraph,blockOutput,limitGraphic,limitOutput} from './physics/block-friction.mjs';
export function attachBlockFriction(root){
 const p=blockParams(JSON.parse(root.dataset.animation)),q=s=>root.querySelector(s),slider=q('[data-time]'),floor=q('[data-floor]'),play=q('[data-play]');
 let timer=null;
 const draw=()=>{const u=Number(slider.value);q('[data-block-motion]').innerHTML=blockMotion(p,u);q('[data-block-graph]').innerHTML=blockGraph(p,u);q('[data-state]').textContent=blockOutput(p,u);};
 const limits=()=>{const f=Number(floor.value);q('[data-limit-state]').textContent=limitOutput(p,f);q('[data-block-limits]').innerHTML=limitGraphic(p,f);};
 const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');};
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';draw();const start=performance.now()-2400*Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,(performance.now()-start)/2400));draw();if(Number(slider.value)>=1)stop();},40);});
 q('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';floor.value=String(p.muF);draw();limits();});
 slider.addEventListener('input',()=>{stop();draw();});floor.addEventListener('input',limits);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
