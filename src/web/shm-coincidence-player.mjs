import {coincidenceParams,coincidenceGraphic,coincidenceGraph,coincidenceOutput} from './physics/shm-coincidence.mjs';
export function attachCoincidencePlayer(root){
 const p=coincidenceParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),phase=root.querySelector('[data-coincidence-phase]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-coincidence-graphic]'),graph=root.querySelector('[data-coincidence-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 const draw=()=>{const u=Number(slider.value),phi=Number(phase.value)*Math.PI/2;graphic.innerHTML=coincidenceGraphic(p,u,phi);graph.innerHTML=coincidenceGraph(p,u,phi);out.textContent=coincidenceOutput(p,u,phi);};
 const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');};
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';draw();const start=performance.now()-1000*p.duration*Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=1)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 slider.addEventListener('input',()=>{stop();draw();});phase.addEventListener('change',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
