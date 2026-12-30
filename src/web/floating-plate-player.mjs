import {floatingParams,floatingState,floatingGraphic,floatingOutput} from './physics/floating-plate.mjs';
export function attachFloatingPlayer(root){
 const p=floatingParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),mode=root.querySelector('[data-floating-mode]'),play=root.querySelector('[data-play]'),g=root.querySelector('[data-floating-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;const draw=()=>{const s=floatingState(p,Number(slider.value),mode.value);g.innerHTML=floatingGraphic(p,s);out.textContent=floatingOutput(s);slider.setAttribute('aria-valuetext','Cの電位 '+s.VC.toFixed(1)+' V');};
 const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');};
 slider.addEventListener('input',()=>{stop();draw();});mode.addEventListener('change',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxVC)slider.value='0';const initial=Number(slider.value),start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const t=Math.min(p.maxVC,initial+(performance.now()-start)*p.maxVC/(1000*p.duration));slider.value=String(t);draw();if(t>=p.maxVC)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);draw();return stop;
}
