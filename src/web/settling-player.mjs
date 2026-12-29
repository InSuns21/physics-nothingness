import {settlingParams,settlingState,settlingGraphic,settlingOutput} from './physics/settling-drag.mjs';
export function attachSettlingPlayer(root){
  const p=settlingParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),trial=root.querySelector('[data-mass]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-settling-graphic]');
  let timer=null;
  function draw(){const t=Number(slider.value),m=Number(trial.value);graphic.innerHTML=settlingGraphic(p,m,t);out.textContent=settlingOutput(settlingState(p,m,t));}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.value='0';draw();}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.duration)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');const start=performance.now()-1000*Number(slider.value);timer=setInterval(()=>{slider.value=String(Math.min(p.duration,(performance.now()-start)/1000));draw();if(Number(slider.value)>=p.duration)stop();},40);});
  root.querySelector('[data-reset]').addEventListener('click',reset);trial.addEventListener('change',reset);slider.addEventListener('input',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
