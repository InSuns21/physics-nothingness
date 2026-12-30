import {photoChargeParams,photoChargeGraphic,photoChargeOutput} from './physics/photo-charge.mjs';
export function attachPhotoChargePlayer(root){
 const p=photoChargeParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-photo-charge-graphic]');
 let timer=null;
 function draw(){const n=Number(slider.value);graphic.innerHTML=photoChargeGraphic(p,n);out.textContent=photoChargeOutput(p,n);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=7)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(7,Number(slider.value)+1));draw();if(Number(slider.value)>=7)stop();},650);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
