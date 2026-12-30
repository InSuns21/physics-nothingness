import {pulleyParams,pulleyState,pulleyGraphic,pulleyOutput} from './physics/movable-pulley.mjs';
export function attachPulleyPlayer(root){
 const p=pulleyParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),ratio=root.querySelector('[data-pulley-ratio]'),button=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-pulley-graphic]');
 let timer=null;
 const draw=()=>{const r=Number(ratio.value),t=Number(slider.value);graphic.innerHTML=pulleyGraphic(p,r,t);out.textContent=pulleyOutput(pulleyState(p,r,t));};
 function stop(){if(timer!==null)clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');}
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.end-1e-6)slider.value='0';draw();const start=performance.now(),initial=Number(slider.value);button.textContent='停止';button.setAttribute('aria-pressed','true');timer=setInterval(()=>{const t=Math.min(p.end,initial+(performance.now()-start)/7000);slider.value=String(t);draw();if(t>=p.end)stop();},50);});
 slider.addEventListener('input',()=>{stop();draw();});ratio.addEventListener('change',()=>{stop();slider.value='0';draw();});root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
