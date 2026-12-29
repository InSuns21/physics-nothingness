import {transitStage,transitGraph,transitOutput} from './physics/coil-transit.mjs';
export function attachCoilTransitPlayer(root){
 const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),stage=root.querySelector('[data-coil-stage]'),graph=root.querySelector('[data-coil-graph]');
 let timer=null;
 const draw=()=>{const t=Number(slider.value);stage.innerHTML=transitStage(p,t);graph.innerHTML=transitGraph(p,t);out.textContent=transitOutput(p,t);};
 const stop=()=>{clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');};
 btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.duration)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.duration,Number(slider.value)+.005));draw();if(Number(slider.value)>=p.duration)stop();},60);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
