import {diffractionState,electronGraphic,electronOutput} from './physics/electron-crystal-refraction.mjs';
export function attachElectronCrystalPlayer(root){
  const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graph=root.querySelector('[data-electron-graphic]');let timer=null;
  function draw(){const s=diffractionState(p.A,p.inner,p.angle,Number(slider.value));graph.innerHTML=electronGraphic(s,p.maxVoltage);out.textContent=electronOutput(s);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.value=String(p.voltage);draw();}
  slider.addEventListener('input',()=>{stop();draw();});
  root.querySelector('[data-reset]').addEventListener('click',reset);
  play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxVoltage){slider.value='1';draw();}play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.maxVoltage,Number(slider.value)+1));draw();if(Number(slider.value)>=p.maxVoltage)stop();},65);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
