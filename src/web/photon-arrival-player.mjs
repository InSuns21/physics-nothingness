import {photonArrivalState,photonArrivalGraphic,photonArrivalOutput} from './physics/photon-arrival.mjs';
export function attachPhotonArrivalPlayer(root){
  const p=JSON.parse(root.dataset.animation),position=root.querySelector('[data-position]'),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graph=root.querySelector('[data-photon-graphic]');
  let timer=null;
  function draw(){const s=photonArrivalState(p,Number(position.value),Number(slider.value));graph.innerHTML=photonArrivalGraphic(p,s);out.textContent=photonArrivalOutput(s);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.value='0';draw();}
  slider.addEventListener('input',()=>{stop();draw();});position.addEventListener('input',reset);root.querySelector('[data-reset]').addEventListener('click',reset);
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=Number(slider.max))reset();btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(Number(slider.max),Number(slider.value)+0.05));draw();if(Number(slider.value)>=Number(slider.max))stop();},80);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
