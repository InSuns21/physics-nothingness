import {gradientParams,gradientState,gradientMotionGraphic,gradientGraph,gradientOutput,tideParams,tideState,tideGraphic,tideGraph,tideOutput} from './physics/mec-013.mjs';
export function attachGradientPlayer(root){
  if(JSON.parse(root.dataset.animation).mode==='tide')return attachTidePlayer(root);
  const p=gradientParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-gradient-graphic]'),graph=root.querySelector('[data-gradient-graph]'),common=root.querySelector('[data-common-accel]');
  let timer=null;
  function draw(){const t=Number(slider.value),a0=Number(common.value);graphic.innerHTML=gradientMotionGraphic(p,t,a0);graph.innerHTML=gradientGraph(p,t,a0);out.textContent=gradientOutput(gradientState(p,t,a0));}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.duration)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.duration,Math.round((Number(slider.value)+.1)*10)/10));draw();if(Number(slider.value)>=p.duration)stop();},40);});
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
  slider.addEventListener('input',()=>{stop();draw();});
  common.addEventListener('change',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}

function attachTidePlayer(root){
  const p=tideParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-gradient-graphic]'),graph=root.querySelector('[data-gradient-graph]'),body=root.querySelector('[data-tide-body]');
  let timer=null;
  function draw(){const a=Number(slider.value),b=body.value;graphic.innerHTML=tideGraphic(p,a,b);graph.innerHTML=tideGraph(p,a,b);out.textContent=tideOutput(tideState(p,a,b));}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=360)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(360,Number(slider.value)+2));draw();if(Number(slider.value)>=360)stop();},40);});
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
  slider.addEventListener('input',()=>{stop();draw();});
  body.addEventListener('change',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
