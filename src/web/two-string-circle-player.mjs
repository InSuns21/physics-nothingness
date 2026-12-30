import {stringsParams,stringsDevice,stringsGraph,stringsOutput} from './physics/two-string-circle.mjs';
export function attachStringsPlayer(root){
 const raw=JSON.parse(root.dataset.animation),sel=root.querySelector('[data-strings-lambda]'),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),device=root.querySelector('[data-strings-device]'),graph=root.querySelector('[data-strings-graph]'),out=root.querySelector('[data-state]');
 let p=stringsParams(raw),timer=null;
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function draw(q){slider.value=String(q);device.innerHTML=stringsDevice(p,q);graph.innerHTML=stringsGraph(p);out.textContent=stringsOutput(p);}
 function move(q){stop();draw(q);}
 sel.addEventListener('change',()=>{p=stringsParams({...raw,lambda:Number(sel.value)});move(0);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));slider.addEventListener('input',()=>move(Number(slider.value)));
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)draw(0);const start=performance.now()-Number(slider.value)*1000*p.duration;play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const q=Math.min(1,(performance.now()-start)/(1000*p.duration));draw(q);if(q>=1)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.currentTarget.open)stop();});if('IntersectionObserver' in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);return stop;
}
