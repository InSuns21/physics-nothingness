import {pulseParams,pulseEnd,pulseState,pulseGraphic,pulseOutput} from './physics/accelerating-pulse-source.mjs';
export function attachPulsePlayer(root){
 const p=pulseParams(JSON.parse(root.dataset.animation)),end=pulseEnd(p),slider=root.querySelector('[data-time]'),button=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-pulse-graphic]');
 let timer=null;
 const draw=()=>{const t=Number(slider.value);graphic.innerHTML=pulseGraphic(p,t);out.textContent=pulseOutput(pulseState(p,t));};
 function stop(){if(timer!==null)clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');}
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=end-1e-6)slider.value='0';draw();const start=performance.now(),initial=Number(slider.value);button.textContent='停止';button.setAttribute('aria-pressed','true');timer=setInterval(()=>{const t=Math.min(end,initial+(performance.now()-start)/3000);slider.value=String(t);draw();if(t>=end)stop();},50);});
 slider.addEventListener('input',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
