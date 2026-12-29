import {floatParams,floatState,floatGraphic,floatOutput} from './physics/accelerating-float.mjs';
export function attachFloatPlayer(root){
  const p=floatParams(JSON.parse(root.dataset.animation)),q=s=>root.querySelector(s),slider=q('[data-time]'),btn=q('[data-play]'),out=q('[data-state]'),graphic=q('[data-float-graphic]');
  let timer=null;
  function draw(){const a=Number(slider.value);graphic.innerHTML=floatGraphic(p,a);out.textContent=floatOutput(floatState(p,a));}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxA)slider.value=String(-p.maxA);draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.maxA,Number(slider.value)+.1));draw();if(Number(slider.value)>=p.maxA)stop();},40);});
  q('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});slider.addEventListener('input',()=>{stop();draw();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches)stop();});if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);stop();draw();return stop;
}
