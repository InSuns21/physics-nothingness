import {inclineDevice,inclineGraph,inclineOutput} from './physics/inclined-projectile.mjs';
export function attachInclinePlayer(root){
 const p=JSON.parse(root.dataset.animation),angle=root.querySelector('[data-incline-angle]'),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),reset=root.querySelector('[data-reset]'),device=root.querySelector('[data-incline-device]'),graph=root.querySelector('[data-incline-graph]'),out=root.querySelector('[data-state]');let timer=null;
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function draw(q){slider.value=q;const deg=Number(angle.value);device.innerHTML=inclineDevice(p,deg,q);graph.innerHTML=inclineGraph(p,deg);out.textContent=inclineOutput(p,deg,q);}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)draw(0);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const q=Math.min(1,Math.round((Number(slider.value)+.01)*100)/100);draw(q);if(q>=1)stop();},40);});
 reset.addEventListener('click',()=>{stop();draw(0);});slider.addEventListener('input',()=>{stop();draw(Number(slider.value));});angle.addEventListener('input',()=>{stop();draw(0);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.currentTarget.open)stop();});
 if(typeof IntersectionObserver!=='undefined')new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);return stop;
}
