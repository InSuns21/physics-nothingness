import {sectorParams,sectorState,sectorGraphic,sectorGraph,sectorOutput} from './physics/sector-flux.mjs';
export function attachSectorPlayer(root){
  const p=sectorParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-sector-graphic]'),graph=root.querySelector('[data-sector-graph]');
  let timer=null;
  function draw(){const t=Number(slider.value);graphic.innerHTML=sectorGraphic(p,t);graph.innerHTML=sectorGraph(p,t);out.textContent=sectorOutput(sectorState(p,t));}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.value='0';draw();}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}const T=Number(slider.max);if(Number(slider.value)>=T)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');const rate=T/5,start=performance.now()-1000*Number(slider.value)/rate;timer=setInterval(()=>{slider.value=String(Math.min(T,rate*(performance.now()-start)/1000));draw();if(Number(slider.value)>=T)stop();},40);});
  root.querySelector('[data-reset]').addEventListener('click',reset);slider.addEventListener('input',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
