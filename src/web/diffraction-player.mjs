import {diffractionParams,diffractionState,diffractionGraphic,diffractionOutput} from './physics/electron-diffraction.mjs';
export function attachDiffractionPlayer(root){
  const p=diffractionParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),order=root.querySelector('[data-order]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-diffraction-graphic]');
  let timer=null;
  function draw(){const V=Number(slider.value),j=Number(order.value);graphic.innerHTML=diffractionGraphic(p,V,j);out.textContent=diffractionOutput(diffractionState(p,V,j));}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.value=String(p.min);draw();}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.max)slider.value=String(p.min);draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');const rate=(p.max-p.min)/p.duration,start=performance.now()-1000*(Number(slider.value)-p.min)/rate;timer=setInterval(()=>{slider.value=String(Math.min(p.max,p.min+Math.round(rate*(performance.now()-start)/1000)));draw();if(Number(slider.value)>=p.max)stop();},50);});
  root.querySelector('[data-reset]').addEventListener('click',reset);order.addEventListener('change',()=>{stop();draw();});slider.addEventListener('input',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
