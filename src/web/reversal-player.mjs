import {reversalParams,reversalTrial,reversalState,reversalGraphic,reversalOutput} from './physics/electric-reversal.mjs';
export function attachReversalPlayer(root){
  const p=reversalParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),trial=root.querySelector('[data-trial]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-reversal-graphic]');
  let timer=null;
  function draw(){const t=Number(slider.value),mode=trial.value;graphic.innerHTML=reversalGraphic(p,mode,t);out.textContent=reversalOutput(reversalState(p,mode,t));}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.max=String(reversalTrial(p,trial.value).end*1e6);slider.value='0';draw();}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}const T=Number(slider.max);if(Number(slider.value)>=T)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');const rate=T/4,start=performance.now()-1000*Number(slider.value)/rate;timer=setInterval(()=>{slider.value=String(Math.min(T,rate*(performance.now()-start)/1000));draw();if(Number(slider.value)>=T)stop();},40);});
  root.querySelector('[data-reset]').addEventListener('click',reset);trial.addEventListener('change',reset);slider.addEventListener('input',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
