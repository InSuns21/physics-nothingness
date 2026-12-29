import {chargeParams,chargeState,chargeGraphic,chargeOutput} from './physics/em-002.mjs';
export function attachChargePlayer(root){
  const p=chargeParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-em002-graphic]');
  let timer=null;
  function draw(){const t=Math.min(p.end,Number(slider.value));graphic.innerHTML=chargeGraphic(p,t);out.textContent=chargeOutput(chargeState(p,t));}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function set(t){stop();slider.value=String(t);draw();}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.end)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');const rate=p.end/6,start=performance.now()-1000*Number(slider.value)/rate;timer=setInterval(()=>{slider.value=String(Math.min(p.end,rate*(performance.now()-start)/1000));draw();if(Number(slider.value)>=p.end)stop();},40);});
  root.querySelector('[data-reset]').addEventListener('click',()=>set(0));root.querySelector('[data-switch]').addEventListener('click',()=>set(p.T));slider.addEventListener('input',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
