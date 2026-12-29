import {diskParams,diskState,diskGraphic,diskOutput} from './physics/disk-balance.mjs';
export function attachDiskPlayer(root){
 const p=diskParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-disk-graphic]');
 let timer=null;
 function draw(){const x=Number(slider.value);graphic.innerHTML=diskGraphic(p,x);out.textContent=diskOutput(diskState(p,x));}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
 btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.max)slider.value=String(p.min);draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.max,Math.round((Number(slider.value)+.02)*100)/100));draw();if(Number(slider.value)>=p.max)stop();},40);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value=String(p.min);draw();});
 slider.addEventListener('input',()=>{stop();draw();});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
