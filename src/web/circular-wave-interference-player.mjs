import {circularGraphic,circularOutput} from './physics/circular-wave-interference.mjs';
export function attachCircularWavePlayer(root){
  const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),phase=root.querySelector('[data-circular-phase]'),position=root.querySelector('[data-circular-x]'),btn=root.querySelector('[data-play]'),g=root.querySelector('[data-circular-graphic]'),out=root.querySelector('[data-state]');
  let timer=null;
  function draw(){const d=Number(phase.value),x=Number(position.value),t=Number(slider.value);g.innerHTML=circularGraphic(p,d,x,t);out.textContent=circularOutput(p,d,x,t);}
  function stop(){clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.T){slider.value='0';draw();}btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.T,Number(slider.value)+.01));draw();if(Number(slider.value)>=p.T)stop();},45);});
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
  for(const el of [slider,position])el.addEventListener('input',()=>{stop();draw();});
  phase.addEventListener('change',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
