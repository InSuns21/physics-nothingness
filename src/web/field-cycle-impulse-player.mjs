import {fieldDevice,fieldGraph,fieldOutput} from './physics/field-cycle-impulse.mjs';
export function attachFieldPlayer(root){
 const p=JSON.parse(root.dataset.animation),end=p.t1+p.h+p.t2,slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),reset=root.querySelector('[data-reset]'),device=root.querySelector('[data-field-device]'),graph=root.querySelector('[data-field-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function draw(t){slider.value=t;device.innerHTML=fieldDevice(p,t);graph.innerHTML=fieldGraph(p,t);out.textContent=fieldOutput(p,t);}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=end-1e-9)draw(0);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const t=Math.min(end,Math.round((Number(slider.value)+.005)*1000)/1000);draw(t);if(t>=end-1e-9)stop();},40);});
 reset.addEventListener('click',()=>{stop();draw(0);});
 slider.addEventListener('input',()=>{stop();draw(Number(slider.value));});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.currentTarget.open)stop();});
 if(typeof IntersectionObserver!=='undefined')new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 return stop;
}
