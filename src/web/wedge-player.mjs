import {wedgeGraphic,wedgeOutput} from './physics/wedge-fringes.mjs';
export function attachWedgePlayer(root){
  const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),medium=root.querySelector('[data-medium]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-wedge-graphic]');
  let timer=null;
  const draw=()=>{const lift=Number(slider.value),n=Number(medium.value);graphic.innerHTML=wedgeGraphic(p,lift,n);out.textContent=wedgeOutput(p,lift,n);};
  function stop(){clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxLift){slider.value='0';draw();}btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.maxLift,Math.round((Number(slider.value)+.02)*100)/100));draw();if(Number(slider.value)>=p.maxLift)stop();},50);});
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';medium.value='1';draw();});
  slider.addEventListener('input',()=>{stop();draw();});medium.addEventListener('change',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
