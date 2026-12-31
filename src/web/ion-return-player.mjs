import {ionParams,ionState,ionGraphic,ionOutput} from './physics/ion-return.mjs';
export function attachIonReturnPlayer(root){
 const p=ionParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),freq=root.querySelector('[data-ion-f]'),phase=root.querySelector('[data-ion-phase]'),button=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-ion-graphic]');
 let timer=null;
 function draw(){const u=Number(slider.value),z=Number(freq.value),psi=Number(phase.value);graphic.innerHTML=ionGraphic(p,u,z,psi);out.textContent=ionOutput(ionState(p,u,z,psi));}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';freq.value='0.5';phase.selectedIndex=0;draw();}
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=2)slider.value='0';draw();const initial=Number(slider.value),start=performance.now();button.textContent='停止';button.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(2,initial+2*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=2)stop();},50);});
 slider.addEventListener('input',()=>{stop();draw();});for(const el of [freq,phase])el.addEventListener('change',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',reset);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
