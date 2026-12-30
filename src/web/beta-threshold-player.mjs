import {betaThresholdState,betaThresholdGraphic,betaThresholdOutput} from './physics/beta-threshold.mjs';
export function attachBetaThresholdPlayer(root){
  const p=JSON.parse(root.dataset.animation),exc=root.querySelector('[data-beta-excitation]'),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graph=root.querySelector('[data-beta-graphic]');let timer=null;
  function draw(){const s=betaThresholdState(p,Number(slider.value),Number(exc.value));graph.innerHTML=betaThresholdGraphic(p,s);out.textContent=betaThresholdOutput(s);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.value=String(p.delta);exc.value=String(p.excitation);draw();}
  slider.addEventListener('input',()=>{stop();draw();});exc.addEventListener('change',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',reset);
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1.8)slider.value='-0.2';btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1.8,Number(slider.value)+.02));draw();if(Number(slider.value)>=1.8)stop();},80);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
