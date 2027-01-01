import {manyRodsParams,manyRodsState,manyRodsDevice,manyRodsOutput} from './physics/em-264-many-rods.mjs';
export function attachManyRodsPlayer(root){
 const p=manyRodsParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),device=root.querySelector('[data-many-device]');
 let timer=null;
 const draw=()=>{const s=manyRodsState(p,p.duration*Number(slider.value)/400);device.innerHTML=manyRodsDevice(p,s);out.textContent=manyRodsOutput(s);};
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=400)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-6000*Number(slider.value)/400;timer=setInterval(()=>{slider.value=String(Math.min(400,Math.round(400*(performance.now()-start)/6000)));draw();if(Number(slider.value)>=400)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
