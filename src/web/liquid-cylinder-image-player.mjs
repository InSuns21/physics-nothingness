import {cylinderImageGraphic,cylinderImageOutput} from './physics/liquid-cylinder-image.mjs';
export function attachCylinderImagePlayer(root){
 const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-cylinder-graphic]');
 let timer=null;
 const draw=()=>{const a=Number(slider.value);graphic.innerHTML=cylinderImageGraphic(p,a);out.textContent=cylinderImageOutput(p,a);};
 function stop(){clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
 btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxAngle){slider.value=String(p.minAngle);draw();}btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.maxAngle,Number(slider.value)+1));draw();if(Number(slider.value)>=p.maxAngle)stop();},70);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value=String(p.minAngle);draw();});
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
