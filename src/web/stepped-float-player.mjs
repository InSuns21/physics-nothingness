import {steppedParams,steppedState,steppedGraphic,steppedGraph,steppedOutput} from './physics/stepped-float.mjs';
export function attachSteppedFloatPlayer(root){
  const p=steppedParams(JSON.parse(root.dataset.animation)),q=s=>root.querySelector(s),slider=q('[data-time]'),btn=q('[data-play]'),out=q('[data-state]'),motion=q('[data-float-motion]'),graph=q('[data-float-graph]');
  let timer=null;
  function draw(){const s=steppedState(p,Number(slider.value));motion.innerHTML=steppedGraphic(p,s);graph.innerHTML=steppedGraph(p,s);out.textContent=steppedOutput(s);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,Number(slider.value)+.01));draw();if(Number(slider.value)>=1)stop();},35);});
  q('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});slider.addEventListener('input',()=>{stop();draw();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches)stop();});
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  stop();draw();return stop;
}
