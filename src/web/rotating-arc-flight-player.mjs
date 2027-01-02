import {flightParams,flightDevice,flightOutput} from './physics/rotating-arc-flight.mjs';
export function attachFlightPlayer(root){
 const p=flightParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),device=root.querySelector('[data-flight-device]'),out=root.querySelector('[data-state]');
 let timer=null;
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function draw(q){slider.value=String(q);device.innerHTML=flightDevice(p,q);out.textContent=flightOutput(p,q);}
 function move(q){stop();draw(q);}
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 root.querySelector('[data-end]').addEventListener('click',()=>move(1));
 slider.addEventListener('input',()=>move(Number(slider.value)));
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)draw(0);const start=performance.now()-Number(slider.value)*4000;play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const q=Math.min(1,(performance.now()-start)/4000);draw(q);if(q>=1)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.currentTarget.open)stop();});
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 return stop;
}
