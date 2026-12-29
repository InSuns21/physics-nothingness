import {coneParams,coneTrajectory,coneState,coneGraphic,coneOutput} from './physics/cone-motion.mjs';
export function attachConePlayer(root){
  const p=coneParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-cone-graphic]'),trial=root.querySelector('[data-cone-trial]');
  let timer=null,points=coneTrajectory(p,trial.value);
  function draw(){const s=coneState(points,Number(slider.value));graphic.innerHTML=coneGraphic(p,s);out.textContent=coneOutput(s);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.duration)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.duration,Math.round((Number(slider.value)+.04)*100)/100));draw();if(Number(slider.value)>=p.duration)stop();},40);});
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
  slider.addEventListener('input',()=>{stop();draw();});
  trial.addEventListener('change',()=>{stop();points=coneTrajectory(p,trial.value);slider.value='0';draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
