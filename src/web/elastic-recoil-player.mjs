import {recoilState,recoilGraphic,recoilOutput} from './physics/elastic-recoil.mjs';
export function attachRecoilPlayer(root){
  const p=JSON.parse(root.dataset.animation),mass=root.querySelector('[data-target-mass]'),slider=root.querySelector('[data-time]'),button=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graph=root.querySelector('[data-recoil-graphic]');
  let timer=null;
  function draw(){const s=recoilState(p,Number(slider.value),Number(mass.value));graph.innerHTML=recoilGraphic(s);out.textContent=recoilOutput(s,p);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.value='0';draw();}
  slider.addEventListener('input',()=>{stop();draw();});mass.addEventListener('change',reset);root.querySelector('[data-reset]').addEventListener('click',reset);
  button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)reset();button.textContent='停止';button.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,Number(slider.value)+0.02));draw();if(Number(slider.value)>=1)stop();},80);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
