import {gratingGraphic,gratingOutput} from './physics/grating-screen.mjs';
export function attachGratingPlayer(root){
  const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-grating-graphic]');
  let timer=null;
  const draw=()=>{const L=Number(slider.value);graphic.innerHTML=gratingGraphic(p,L);out.textContent=gratingOutput(p,L);};
  function stop(){clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)<=p.minDistance){slider.value=String(p.maxDistance);draw();}btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.max(p.minDistance,Math.round((Number(slider.value)-.003)*1000)/1000));draw();if(Number(slider.value)<=p.minDistance)stop();},50);});
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value=String(p.maxDistance);draw();});
  slider.addEventListener('input',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
