import {dragDevice,dragOutput} from './physics/central-drag-comparison.mjs';
export function attachCentralDragComparison(root){
 const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),reset=root.querySelector('[data-reset]'),device=root.querySelector('[data-drag-device]'),out=root.querySelector('[data-state]');
 let timer=null;
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function draw(q){slider.value=q;device.innerHTML=dragDevice(p,q);out.textContent=dragOutput(p,q);}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.qMax)draw(0);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const q=Math.min(p.qMax,Math.round((Number(slider.value)+.001)*1000)/1000);draw(q);if(q>=p.qMax)stop();},40);});
 reset.addEventListener('click',()=>{stop();draw(0);});slider.addEventListener('input',()=>{stop();draw(Number(slider.value));});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.currentTarget.open)stop();});
 if(typeof IntersectionObserver!=='undefined')new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);return stop;
}
