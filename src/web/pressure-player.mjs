import {pressureGraphic,pressureOutput} from './physics/radiation-pressure.mjs';
export function attachPressurePlayer(root){
  const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),angle=root.querySelector('[data-angle]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-pressure-graphic]');
  let timer=null;
  const draw=()=>{const R=Number(slider.value),[c,s]=angle.value==='normal'?[1,0]:angle.value==='steep'?[.6,.8]:[.8,.6];graphic.innerHTML=pressureGraphic(p,R,c,s);out.textContent=pressureOutput(p,R,c,s);};
  function stop(){clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1){slider.value='0';draw();}btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,Math.round((Number(slider.value)+.01)*100)/100));draw();if(Number(slider.value)>=1)stop();},60);});
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';angle.value='oblique';draw();});
  slider.addEventListener('input',()=>{stop();draw();});angle.addEventListener('change',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
