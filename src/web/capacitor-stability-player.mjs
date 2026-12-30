import {stabilityParams,stabilityState,stabilityGraphic,stabilityOutput} from './physics/capacitor-stability.mjs';
export function attachStabilityPlayer(root){
 const p=stabilityParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),mode=root.querySelector('[data-stability-mode]'),play=root.querySelector('[data-play]'),g=root.querySelector('[data-stability-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 const draw=()=>{const s=stabilityState(p,Number(slider.value),mode.value);g.innerHTML=stabilityGraphic(p,s);out.textContent=stabilityOutput(s);slider.setAttribute('aria-valuetext','変位割合 '+s.u.toFixed(3));};
 const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');};
 slider.addEventListener('input',()=>{stop();draw();});mode.addEventListener('change',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=.65)slider.value='0';const initial=Number(slider.value),start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const u=Math.min(.65,initial+(performance.now()-start)*.65/(1000*p.duration));slider.value=String(u);draw();if(u>=.65)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);draw();return stop;
}
