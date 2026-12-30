import {oilState,oilGraphic,oilOutput} from './physics/oil-drop.mjs';
export function attachOilPlayer(root){
  const p=JSON.parse(root.dataset.animation),mode=root.querySelector('[data-oil-mode]'),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graph=root.querySelector('[data-oil-graphic]');
  let timer=null;
  function draw(){const s=oilState(p,mode.value,Number(slider.value));graph.innerHTML=oilGraphic(p,s);out.textContent=oilOutput(s);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.value='0';draw();}
  slider.addEventListener('input',()=>{stop();draw();});mode.addEventListener('change',reset);root.querySelector('[data-reset]').addEventListener('click',reset);
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.duration)reset();btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.duration,Number(slider.value)+0.02));draw();if(Number(slider.value)>=p.duration)stop();},40);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
