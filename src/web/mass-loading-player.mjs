import {loadingParams,loadingDevice,loadingGraph,loadingOutput} from './physics/mass-loading.mjs';
export function attachLoadingPlayer(root){
 const raw=JSON.parse(root.dataset.animation),ratio=root.querySelector('[data-loading-ratio]'),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),device=root.querySelector('[data-loading-device]'),graph=root.querySelector('[data-loading-graph]'),out=root.querySelector('[data-state]');
 let p=loadingParams(raw),timer=null;
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function draw(q){slider.value=String(q);device.innerHTML=loadingDevice(p,q);graph.innerHTML=loadingGraph(p,q);out.textContent=loadingOutput(p,q);}
 function move(q){stop();draw(q);}
 ratio.addEventListener('change',()=>{p=loadingParams({...raw,ratio:Number(ratio.value)});move(0);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 root.querySelector('[data-loading-event]').addEventListener('click',()=>move(p.event));
 slider.addEventListener('input',()=>move(Number(slider.value)));
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)draw(0);const start=performance.now()-Number(slider.value)*1000*p.duration;play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const q=Math.min(1,(performance.now()-start)/(1000*p.duration));draw(q);if(q>=1)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.currentTarget.open)stop();});
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);return stop;
}
