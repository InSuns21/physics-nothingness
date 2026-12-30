import {waterGraphic,waterOutput} from './physics/water-wave-fronts.mjs';
export function attachWaterWavePlayer(root){
  const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),mode=root.querySelector('[data-wave-mode]'),angle=root.querySelector('[data-wave-angle]'),btn=root.querySelector('[data-play]'),graphic=root.querySelector('[data-water-front-graphic]'),out=root.querySelector('[data-state]');
  let timer=null;
  const draw=()=>{const t=Number(slider.value),a=Number(angle.value);angle.disabled=mode.value==='reflect';graphic.innerHTML=waterGraphic(p,mode.value,a,t);out.textContent=waterOutput(p,mode.value,a,t);};
  function stop(){clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1.2){slider.value='0';draw();}btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1.2,Number(slider.value)+.02));draw();if(Number(slider.value)>=1.2)stop();},45);});
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
  slider.addEventListener('input',()=>{stop();draw();});
  for(const select of [mode,angle])select.addEventListener('change',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
