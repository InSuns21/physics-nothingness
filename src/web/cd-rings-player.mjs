import {ringGraphic,ringOutput} from './physics/cd-rings.mjs';
export function attachRingPlayer(root){
 const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),button=root.querySelector('[data-play]'),graphic=root.querySelector('[data-ring-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 const draw=()=>{const z=Number(slider.value);graphic.innerHTML=ringGraphic(p,z);out.textContent=ringOutput(p,z);};
 const stop=()=>{clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');};
 slider.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value=String(p.initialZ);draw();});
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxZ){slider.value=String(p.minZ);draw();}button.textContent='停止';button.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.maxZ,Number(slider.value)+1));draw();if(Number(slider.value)>=p.maxZ)stop();},100);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
