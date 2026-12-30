import {membraneParams,membraneAt,membraneGraphic,membraneOutput} from './physics/selective-membrane.mjs';
export function attachMembranePlayer(root){
 const p=membraneParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-membrane-graphic]');
 let raf=0,playing=false,last=0,elapsed=0;
 function draw(){const s=membraneAt(p,Number(slider.value));graphic.innerHTML=membraneGraphic(p,s);out.textContent=membraneOutput(s);}
 function stop(){playing=false;cancelAnimationFrame(raf);play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function tick(now){if(!playing)return;elapsed=Math.min(1,elapsed+(now-last)/5000);last=now;slider.value=String(elapsed);draw();if(elapsed>=1)stop();else raf=requestAnimationFrame(tick);}
 play.addEventListener('click',()=>{if(playing){stop();return;}if(Number(slider.value)>=1)slider.value='0';elapsed=Number(slider.value);draw();playing=true;last=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');raf=requestAnimationFrame(tick);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
