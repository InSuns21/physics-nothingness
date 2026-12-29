import {loopParams,loopState,loopGraphic,loopOutput} from './physics/flux-loop.mjs';
export function attachLoopPlayer(root){
  const p=loopParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),trial=root.querySelector('[data-trial]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-loop-graphic]');
  let timer=null;
  function draw(){const t=Number(slider.value),shape=trial.value;graphic.innerHTML=loopGraphic(p,shape,t);out.textContent=loopOutput(loopState(p,shape,t));}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.value='0';draw();}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}const T=Number(slider.max);if(Number(slider.value)>=T)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');const rate=T/5,start=performance.now()-1000*Number(slider.value)/rate;timer=setInterval(()=>{slider.value=String(Math.min(T,rate*(performance.now()-start)/1000));draw();if(Number(slider.value)>=T)stop();},40);});
  root.querySelector('[data-reset]').addEventListener('click',reset);trial.addEventListener('change',reset);slider.addEventListener('input',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
