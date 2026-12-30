import {hemisphereParams,hemisphereDevice,hemisphereGraph,hemisphereOutput,hemisphereMovingParams,hemisphereMovingState,hemisphereMovingDevice,hemisphereMovingOutput,hemisphereComparison} from './physics/hemisphere-release.mjs';
export function attachHemispherePlayer(root){
 const raw=JSON.parse(root.dataset.animation),beta=root.querySelector('[data-hemisphere-beta]'),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),device=root.querySelector('[data-hemisphere-device]'),graph=root.querySelector('[data-hemisphere-graph]'),out=root.querySelector('[data-state]');
 const mode=root.querySelector('[data-hemisphere-mode]'),ratio=root.querySelector('[data-hemisphere-ratio]'),compare=root.querySelector('[data-hemisphere-compare]');
 let p=hemisphereParams(raw),timer=null;
 function select(){const config={...raw,beta:Number(beta.value)},fixed=hemisphereParams(config),moving=hemisphereMovingParams({...config,q:1/(1+Number(ratio.value))});p=mode.value==='moving'?moving:fixed;compare.textContent=hemisphereComparison(fixed,moving);move(0);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function draw(q){slider.value=String(q);const moving=mode.value==='moving';device.innerHTML=moving?hemisphereMovingDevice(p,q):hemisphereDevice(p,q);graph.innerHTML=hemisphereGraph(p,q,moving?hemisphereMovingState:undefined);out.textContent=moving?hemisphereMovingOutput(p,q):hemisphereOutput(p,q);}
 function move(q){stop();draw(q);}
 beta.addEventListener('change',select);mode.addEventListener('change',select);ratio.addEventListener('change',select);
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 root.querySelector('[data-hemisphere-release]').addEventListener('click',()=>move(p.td/p.end));
 slider.addEventListener('input',()=>move(Number(slider.value)));
 play.addEventListener('click',()=>{
  if(timer!==null){stop();return;}
  if(Number(slider.value)>=1)draw(0);
  const start=performance.now()-Number(slider.value)*1000*p.duration;
  play.textContent='停止';play.setAttribute('aria-pressed','true');
  timer=setInterval(()=>{const q=Math.min(1,(performance.now()-start)/(1000*p.duration));draw(q);if(q>=1)stop();},40);
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.currentTarget.open)stop();});
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);return stop;
}
