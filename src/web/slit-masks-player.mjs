import {maskGraphic,maskOutput} from './physics/slit-masks.mjs';
export function attachMaskPlayer(root){
  const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-mask-graphic]');
  let timer=null;
  const draw=(q=Number(slider.value))=>{graphic.innerHTML=maskGraphic(p,q);out.textContent=maskOutput(p,q);};
  const stop=()=>{clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');};
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1){slider.value='0';draw();}btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,Math.round((Number(slider.value)+.01)*1000)/1000));draw();if(Number(slider.value)>=1)stop();},50);});
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
  slider.addEventListener('input',()=>{stop();draw();});
  for(const b of root.querySelectorAll('[data-probe]'))b.addEventListener('click',()=>{stop();slider.value=b.dataset.probe;draw(Number(b.dataset.probe));});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
