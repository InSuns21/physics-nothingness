import {bentParams,bentState,bentGraphic,bentOutput} from './physics/bent-rod.mjs';
export function attachBentPlayer(root){
 const p=bentParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-bent-graphic]');
 let timer=null;
 function draw(){const s=bentState(p,Number(slider.value));graphic.innerHTML=bentGraphic(p,s);out.textContent=bentOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(theta){stop();slider.value=String(Math.min(p.maxAngle,theta));draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxAngle)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-1000*p.duration*Number(slider.value)/p.maxAngle;timer=setInterval(()=>{slider.value=String(Math.min(p.maxAngle,p.maxAngle*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=p.maxAngle)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 root.querySelector('[data-bent-sixty]').addEventListener('click',()=>move(60));
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
