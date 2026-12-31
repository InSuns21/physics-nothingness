import {meterParams,meterState,meterDevice,meterOutput} from './physics/meter-burden.mjs';
export function attachMeterPlayer(root){
 const p=meterParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),device=root.querySelector('[data-meter-device]');
 let timer=null;
 const draw=()=>{const s=meterState(p,Number(slider.value));device.innerHTML=meterDevice(p,s);out.textContent=meterOutput(s);};
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxX)slider.value=String(p.initialX);draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const span=p.maxX-p.initialX,start=performance.now()-1000*p.duration*(Number(slider.value)-p.initialX)/span;timer=setInterval(()=>{slider.value=String(Math.min(p.maxX,p.initialX+span*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=p.maxX)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value=String(p.initialX);draw();});
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
