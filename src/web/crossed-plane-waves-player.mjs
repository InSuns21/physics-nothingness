import {crossedGraphic,crossedOutput} from './physics/crossed-plane-waves.mjs';
export function attachCrossedPlayer(root){
 const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),angle=root.querySelector('[data-crossed-angle]'),phase=root.querySelector('[data-crossed-phase]'),btn=root.querySelector('[data-play]'),g=root.querySelector('[data-crossed-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 const draw=()=>{const a=Number(angle.value),d=Number(phase.value),t=Number(slider.value);g.innerHTML=crossedGraphic(p,a,d,t);out.textContent=crossedOutput(p,a,d,t);};
 function stop(){clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
 btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1){slider.value='0';draw();}btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,Number(slider.value)+.02));draw();if(Number(slider.value)>=1)stop();},45);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 slider.addEventListener('input',()=>{stop();draw();});
 for(const e of [angle,phase])e.addEventListener('change',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
