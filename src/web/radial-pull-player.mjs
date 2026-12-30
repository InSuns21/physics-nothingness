import {radialParams,radialState,radialGraphic,radialOutput} from './physics/radial-pull.mjs';
export function attachRadialPlayer(root){
  const p=radialParams(JSON.parse(root.dataset.animation)),q=s=>root.querySelector(s),slider=q('[data-time]'),btn=q('[data-play]'),out=q('[data-state]'),graphic=q('[data-radial-graphic]');
  let timer=null;
  function draw(){const s=radialState(p,Number(slider.value));graphic.innerHTML=radialGraphic(p,s);out.textContent=radialOutput(s);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function move(t){stop();slider.value=String(t);draw();}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.total)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');const start=performance.now()-1000*Number(slider.value);timer=setInterval(()=>{slider.value=String(Math.min(p.total,(performance.now()-start)/1000));draw();if(Number(slider.value)>=p.total)stop();},40);});
  q('[data-reset]').addEventListener('click',()=>move(0));
  q('[data-radial-end]').addEventListener('click',()=>move(p.holdBefore+p.pullDuration));
  slider.addEventListener('input',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
