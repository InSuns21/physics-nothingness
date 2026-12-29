import {rectifierParams,rectifierState,rectifierGraphic,rectifierOutput} from './physics/rectifier-wave.mjs';
export function attachRectifierPlayer(root){
  const p=rectifierParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),trial=root.querySelector('[data-trial]'),res=root.querySelector('[data-resistance]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-rectifier-graphic]');
  let timer=null;
  function draw(){const x=Number(slider.value),R=Number(res.value);graphic.innerHTML=rectifierGraphic(p,trial.value,R,x);out.textContent=rectifierOutput(rectifierState(p,trial.value,R,x));}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.value='0';draw();}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');const start=performance.now()-1000*p.duration*Number(slider.value);timer=setInterval(()=>{slider.value=String(Math.min(1,(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=1)stop();},50);});
  root.querySelector('[data-reset]').addEventListener('click',reset);trial.addEventListener('change',()=>{stop();draw();});res.addEventListener('change',()=>{stop();draw();});slider.addEventListener('input',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
