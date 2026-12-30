import {braggParams,braggState,braggGraphic,braggOutput} from './physics/bragg-reflection.mjs';
export function attachBraggPlayer(root){
  const p=braggParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-bragg-graphic]');
  let timer=null;
  function draw(){const s=braggState(p,Number(slider.value));graphic.innerHTML=braggGraphic(s);out.textContent=braggOutput(s);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.value='0.2';draw();}
  slider.addEventListener('input',()=>{stop();draw();});
  root.querySelector('[data-reset]').addEventListener('click',reset);
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=.99){slider.value='.01';draw();}btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(.99,Number(slider.value)+.005));draw();if(Number(slider.value)>=.99)stop();},80);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
