import {rassParams,rassGraphic,rassOutput} from './physics/rass-coherence.mjs';
export function attachRassPlayer(root){
 const p=rassParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),q=root.querySelector('[data-rass-frequency]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-rass-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const a=Number(q.value),b=Number(slider.value);graphic.innerHTML=rassGraphic(p,a,b);out.textContent=rassOutput(p,a,b);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';draw();const start=performance.now()-1000*p.duration*Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=1)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';q.value='1';draw();});
 for(const el of [slider,q])el.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
