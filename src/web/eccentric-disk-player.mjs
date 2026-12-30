import {eccentricState,diskGraphic,diskEnergyGraph,diskOutput} from './physics/eccentric-disk.mjs';
export function attachEccentricDiskPlayer(root){
  const p=JSON.parse(root.dataset.animation),ratio=root.querySelector('[data-eccentric-ratio]'),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),disk=root.querySelector('[data-eccentric-disk]'),graph=root.querySelector('[data-eccentric-energy]');let timer=null;
  function draw(){const s=eccentricState(Number(ratio.value),p.sinAlpha,Number(slider.value));disk.innerHTML=diskGraphic(s);graph.innerHTML=diskEnergyGraph(s);out.textContent=diskOutput(s,p);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
  function reset(){stop();slider.value='0';draw();}
  slider.addEventListener('input',()=>{stop();draw();});ratio.addEventListener('change',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',reset);
  play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=2*Math.PI)reset();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(2*Math.PI,Number(slider.value)+0.05));draw();if(Number(slider.value)>=2*Math.PI)stop();},80);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
