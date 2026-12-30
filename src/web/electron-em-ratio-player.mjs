import {ratioParams,ratioState,ratioGraphic,ratioOutput} from './physics/electron-em-ratio.mjs';
export function attachRatioPlayer(root){
  const p=ratioParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-ratio-graphic]'),trial=root.querySelector('[data-ratio-trial]');
  let timer=null;
  function draw(){const s=ratioState(p,Number(trial.value),Number(slider.value));graphic.innerHTML=ratioGraphic(s);out.textContent=ratioOutput(s);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.value='0';draw();}
  slider.addEventListener('input',()=>{stop();draw();});trial.addEventListener('change',reset);
  root.querySelector('[data-reset]').addEventListener('click',reset);
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)reset();btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,Number(slider.value)+.01));draw();if(Number(slider.value)>=1)stop();},40);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
