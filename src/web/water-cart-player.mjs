import {waterCartParams,waterCartState,waterCartGraphic,waterCartOutput} from './physics/water-cart.mjs';
export function attachWaterCartPlayer(root){
  const p=waterCartParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-water-graphic]'),trial=root.querySelector('[data-water-trial]');
  let timer=null;
  function draw(){const s=waterCartState(p,trial.value,Number(slider.value));graphic.innerHTML=waterCartGraphic(p,s);out.textContent=waterCartOutput(s);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.duration)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.duration,Math.round((Number(slider.value)+.04)*100)/100));draw();if(Number(slider.value)>=p.duration)stop();},40);});
  function reset(){stop();slider.value='0';draw();}
  root.querySelector('[data-reset]').addEventListener('click',reset);slider.addEventListener('input',()=>{stop();draw();});trial.addEventListener('change',reset);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
