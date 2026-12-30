import {fluxMeasurementState,fluxRingGraphic,fluxGraphGraphic,fluxOutput} from './physics/concentric-flux.mjs';
export function attachFluxMeasurementPlayer(root){
 const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-flux-ring-view]'),graph=root.querySelector('[data-flux-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const x=Number(slider.value),s=fluxMeasurementState(p,x);slider.setAttribute('aria-valuetext','面積比 '+x.toFixed(2)+'、半径 '+(s.r*100).toFixed(2)+' cm');graphic.innerHTML=fluxRingGraphic(x);graph.innerHTML=fluxGraphGraphic(p,x);out.textContent=fluxOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{
  if(timer!==null){stop();return;}
  if(Number(slider.value)>=9)slider.value='0';draw();
  play.textContent='停止';play.setAttribute('aria-pressed','true');
  timer=setInterval(()=>{slider.value=String(Math.min(9,(Math.round(Number(slider.value)*20)+1)/20));draw();if(Number(slider.value)>=9)stop();},1000*p.duration/180);
 });
 slider.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
