import {comptonState,comptonGraphic,comptonOutput} from './physics/compton-scattering.mjs';
export function attachComptonPlayer(root){
  const p=JSON.parse(root.dataset.animation),angle=root.querySelector('[data-angle]'),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graph=root.querySelector('[data-compton-graphic]');let timer=null;
  function draw(){const s=comptonState(p,Number(angle.value),Number(slider.value));graph.innerHTML=comptonGraphic(s);out.textContent=comptonOutput(s);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.value='0';draw();}
  slider.addEventListener('input',()=>{stop();draw();});angle.addEventListener('input',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',reset);
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)reset();btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,Number(slider.value)+.02));draw();if(Number(slider.value)>=1)stop();},80);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
