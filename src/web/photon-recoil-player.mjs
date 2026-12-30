import {photonRecoil,recoilGraphic,recoilOutput} from './physics/photon-recoil.mjs';
export function attachPhotonRecoilPlayer(root){
  const p=JSON.parse(root.dataset.animation),mass=root.querySelector('[data-recoil-rest]'),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graph=root.querySelector('[data-recoil-graphic]');let timer=null;
  function draw(){const s=photonRecoil(Number(mass.value),Number(slider.value));graph.innerHTML=recoilGraphic(s,p.maxEnergy);out.textContent=recoilOutput(s);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.value=String(p.energy);mass.value=String(p.rest);draw();}
  slider.addEventListener('input',()=>{stop();draw();});mass.addEventListener('change',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',reset);
  play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxEnergy){slider.value='0';draw();}play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.maxEnergy,Number(slider.value)+0.05));draw();if(Number(slider.value)>=p.maxEnergy)stop();},100);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
