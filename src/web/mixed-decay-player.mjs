import {decayState,decayBars,decayGraph,decayOutput} from './physics/mixed-decay.mjs';
export function attachDecayPlayer(root){
  const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),bars=root.querySelector('[data-decay-bars]'),graph=root.querySelector('[data-decay-graph]');
  let timer=null;
  function draw(){const s=decayState(p,Number(slider.value));bars.innerHTML=decayBars(p,s);graph.innerHTML=decayGraph(p,s);out.textContent=decayOutput(s);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.value='0';draw();}
  slider.addEventListener('input',()=>{stop();draw();});
  root.querySelector('[data-reset]').addEventListener('click',reset);
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=Number(slider.max))reset();btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(Number(slider.max),Number(slider.value)+0.5));draw();if(Number(slider.value)>=Number(slider.max))stop();},100);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
