import {photoParams,photoState,photoGraphic,photoOutput} from './physics/photoelectron-filter.mjs';
export function attachPhotoPlayer(root){
  const p=photoParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-photo-graphic]');
  let timer=null;
  function draw(){const V=Number(slider.value);graphic.innerHTML=photoGraphic(p,V);out.textContent=photoOutput(photoState(p,V));}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.value='0';draw();}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.max)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');const rate=p.max/p.duration,start=performance.now()-1000*Number(slider.value)/rate;timer=setInterval(()=>{slider.value=String(Math.min(p.max,Math.round(rate*(performance.now()-start)/10)/100));draw();if(Number(slider.value)>=p.max)stop();},50);});
  root.querySelector('[data-reset]').addEventListener('click',reset);slider.addEventListener('input',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
