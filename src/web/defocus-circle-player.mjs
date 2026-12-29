import {defocusGraphic,defocusOutput} from './physics/defocus-circle.mjs';
export function attachDefocusPlayer(root){
  const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),ap=root.querySelector('[data-aperture]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-defocus-graphic]');
  let timer=null;const draw=()=>{const x=Number(slider.value),f=Number(ap.value);graphic.innerHTML=defocusGraphic(p,x,f);out.textContent=defocusOutput(p,x,f);};
  const stop=()=>{clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');};
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxScreen){slider.value='0';draw();}btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.maxScreen,Math.round((Number(slider.value)+.1)*10)/10));draw();if(Number(slider.value)>=p.maxScreen)stop();},50);});
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value=String(p.initialScreen);ap.value='1';draw();});
  slider.addEventListener('input',()=>{stop();draw();});ap.addEventListener('change',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
