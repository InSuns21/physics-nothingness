import {arcBounceParams,arcBounceGraphic,arcBounceOutput} from './physics/arc-bounce-slide.mjs';
export function attachArcBouncePlayer(root){
 const p=arcBounceParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-arc-graphic]');
 let timer=null;
 function draw(){const t=Number(slider.value);graphic.innerHTML=arcBounceGraphic(p,t);out.textContent=arcBounceOutput(p,t);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(t){stop();slider.value=String(t);draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.end-1e-9)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-3000*Number(slider.value);timer=setInterval(()=>{const t=Math.min(p.end,(performance.now()-start)/3000);slider.value=String(t);draw();if(t>=p.end)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 root.querySelector('[data-free-limit]').addEventListener('click',()=>move(p.free.limit));
 root.querySelector('[data-fixed-limit]').addEventListener('click',()=>move(p.fixed.limit));
 root.querySelector('[data-arc-end]').addEventListener('click',()=>move(p.end));
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
