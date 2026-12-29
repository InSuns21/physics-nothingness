import {releaseParams,releaseState,releaseGraphic,releaseOutput} from './physics/pendulum-release.mjs';
export function attachReleasePlayer(root){
  const p=releaseParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-release-graphic]');
  let timer=null;
  function draw(){const t=Number(slider.value);graphic.innerHTML=releaseGraphic(p,t);out.textContent=releaseOutput(releaseState(p,t));}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function seek(t){stop();slider.value=String(t);draw();}
  btn.addEventListener('click',()=>{
    if(timer!==null){stop();return;}
    if(Number(slider.value)>=p.total)slider.value='0';
    draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');
    timer=setInterval(()=>{
      slider.value=String(Math.min(p.total,Number(slider.value)+.01));
      draw();if(Number(slider.value)>=p.total)stop();
    },30);
  });
  root.querySelector('[data-reset]').addEventListener('click',()=>seek(0));
  root.querySelector('[data-release]').addEventListener('click',()=>seek(p.releaseTime));
  slider.addEventListener('input',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
