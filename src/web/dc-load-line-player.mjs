import {loadParams,loadState,loadGraphic,loadOutput} from './physics/dc-load-line.mjs';
export function attachLoadPlayer(root){
 const p=loadParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),button=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-load-graphic]');
 let timer=null;
 const draw=()=>{const R=Number(slider.value);graphic.innerHTML=loadGraphic(p,R);out.textContent=loadOutput(loadState(p,R));};
 function stop(){if(timer!==null)clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value=String(p.initialR);draw();}
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxR)slider.value=String(p.minR);draw();const start=performance.now(),initial=Number(slider.value);button.textContent='停止';button.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.maxR,initial+(p.maxR-p.minR)*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=p.maxR)stop();},50);});
 slider.addEventListener('input',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',reset);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
