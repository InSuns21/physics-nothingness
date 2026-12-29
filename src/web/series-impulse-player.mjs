import {seriesParams,seriesState,seriesGraphic,seriesOutput} from './physics/series-impulse.mjs';
export function attachSeriesPlayer(root){
  const p=seriesParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),frame=root.querySelector('[data-trial]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-series-graphic]');
  let timer=null;
  function draw(){const t=Number(slider.value);graphic.innerHTML=seriesGraphic(p,t,frame.value);out.textContent=seriesOutput(seriesState(p,t));}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function seek(t){stop();slider.value=String(t);draw();}
  frame.addEventListener('change',()=>{stop();draw();});
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.T)slider.value='0';btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.T,Number(slider.value)+.025));draw();if(Number(slider.value)>=p.T)stop();},25);});
  root.querySelector('[data-reset]').addEventListener('click',()=>seek(0));root.querySelector('[data-peak]').addEventListener('click',()=>seek(p.T/4));
  slider.addEventListener('input',()=>{stop();draw();});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
