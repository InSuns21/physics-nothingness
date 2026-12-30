import {dielectricParams,dielectricState,dielectricGraphic,dielectricOutput} from './physics/dielectric-configurations.mjs';
export function attachDielectricPlayer(root){
  const p=dielectricParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),mode=root.querySelector('[data-dielectric-mode]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-dielectric-graphic]'),out=root.querySelector('[data-state]');
  let timer=null,start=0,initial=0;
  function draw(){const s=dielectricState(p,Number(slider.value),mode.value);graphic.innerHTML=dielectricGraphic(s);out.textContent=dielectricOutput(s);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
  slider.addEventListener('input',()=>{stop();draw();});
  mode.addEventListener('change',()=>{stop();draw();});
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
  play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';initial=Number(slider.value);start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');draw();
    timer=setInterval(()=>{const f=Math.min(1,initial+(performance.now()-start)/(1000*p.duration));slider.value=String(f);draw();if(f>=1)stop();},50);
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
