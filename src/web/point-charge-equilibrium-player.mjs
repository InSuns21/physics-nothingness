import {equilibriumParams,equilibriumState,equilibriumGraphic,equilibriumOutput} from './physics/point-charge-equilibrium.mjs';
export function attachEquilibriumPlayer(root){
 const p=equilibriumParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),button=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-eq-graphic]');
 let timer=null;
 function draw(){const z=Number(slider.value);graphic.innerHTML=equilibriumGraphic(p,z);out.textContent=equilibriumOutput(equilibriumState(p,z));}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');}
 function set(z){stop();slider.value=String(z);draw();}
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.max)slider.value=String(p.min);draw();const initial=Number(slider.value),start=performance.now();button.textContent='停止';button.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.max,initial+(p.max-p.min)*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=p.max)stop();},50);});
 slider.addEventListener('input',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',()=>set(p.initial));root.querySelector('[data-equilibrium]').addEventListener('click',()=>set(p.z0));
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
