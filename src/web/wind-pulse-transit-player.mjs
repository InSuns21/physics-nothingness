import {windParams,windState,windGraphic,windOutput} from './physics/wind-pulse-transit.mjs';
export function attachWindPulsePlayer(root){
 const p=windParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),dir=root.querySelector('[data-wind-dir]'),button=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-wind-graphic]');
 let timer=null;
 const draw=()=>{const f=Number(slider.value);graphic.innerHTML=windGraphic(p,dir.value,f);out.textContent=windOutput(windState(p,dir.value,f));};
 function stop(){if(timer!==null)clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';draw();const start=performance.now(),initial=Number(slider.value);button.textContent='停止';button.setAttribute('aria-pressed','true');timer=setInterval(()=>{const f=Math.min(1,initial+(performance.now()-start)/4000);slider.value=String(f);draw();if(f>=1)stop();},50);});
 slider.addEventListener('input',()=>{stop();draw();});dir.addEventListener('change',reset);root.querySelector('[data-reset]').addEventListener('click',reset);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
