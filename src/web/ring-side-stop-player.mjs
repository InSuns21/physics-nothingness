import {ringParams,ringTrajectory,ringState,ringDevice,ringOutput} from './physics/ring-side-stop.mjs';
export function attachRingSideStop(root){
 const p=ringParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),mode=root.querySelector('[data-ring-mode]'),play=root.querySelector('[data-play]'),device=root.querySelector('[data-ring-device]'),out=root.querySelector('[data-state]');
 let timer=null,states=ringTrajectory(p,mode.value);
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function draw(f){slider.value=String(f);const z=ringState(states,f);device.innerHTML=ringDevice(p,z,mode.value);out.textContent=ringOutput(z,z===states.at(-1));}
 function move(f){stop();draw(f);}
 mode.addEventListener('change',()=>{stop();states=ringTrajectory(p,mode.value);draw(0);});
 slider.addEventListener('input',()=>move(Number(slider.value)));
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)draw(0);const duration=states.at(-1).t*1000,start=performance.now()-Number(slider.value)*duration;play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const f=Math.min(1,(performance.now()-start)/duration);draw(f);if(f>=1)stop();},35);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.currentTarget.open)stop();});
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);return stop;
}
