import {thermoOpticParams,thermoOpticState,thermoOpticGraphic,thermoOpticOutput} from './physics/thermo-optic-fringes.mjs';
export function attachThermoOpticPlayer(root){
  const p=thermoOpticParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-thermo-optic-graphic]');
  let timer=null;
  function draw(){const s=thermoOpticState(p,Number(slider.value));graphic.innerHTML=thermoOpticGraphic(p,s);out.textContent=thermoOpticOutput(s);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
  play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxTemp)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-1000*p.duration*Number(slider.value)/p.maxTemp;timer=setInterval(()=>{slider.value=String(Math.min(p.maxTemp,p.maxTemp*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=p.maxTemp)stop();},50);});
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
  slider.addEventListener('input',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
