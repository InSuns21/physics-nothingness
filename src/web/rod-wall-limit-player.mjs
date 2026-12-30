import {rodParams,rodState,rodGraphic,rodOutput} from './physics/rod-wall-limit.mjs';
export function attachRodPlayer(root){
 const p=rodParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-rod-graphic]');
 let timer=null;
 function draw(){const s=rodState(p,Number(slider.value));graphic.innerHTML=rodGraphic(p,s);out.textContent=rodOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(u){stop();slider.value=String(u);draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-1000*p.duration*Number(slider.value);timer=setInterval(()=>{slider.value=String(Math.min(1,(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=1)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(.5));
 root.querySelector('[data-rod-limit]').addEventListener('click',()=>move(Math.max(0,Math.min(1,Math.floor(((p.mu*(p.M+p.m)/p.cot-p.M/2)/p.m+1e-10)*1000)/1000))));
 root.querySelector('[data-rod-end]').addEventListener('click',()=>move(1));
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
