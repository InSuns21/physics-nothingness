import {connectedParams,connectedState,connectedGraphic,connectedOutput} from './physics/connected-vessels.mjs';
export function attachConnectedPlayer(root){
 const p=connectedParams(JSON.parse(root.dataset.animation)),trial=root.querySelector('[data-connected-trial]'),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-connected-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const s=connectedState(p,trial.value,Number(slider.value));graphic.innerHTML=connectedGraphic(p,s);out.textContent=connectedOutput(s);}
 function stop(){if(timer!==null)clearTimeout(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(v){stop();slider.value=String(v);draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}move(0);if(matchMedia('(prefers-reduced-motion: reduce)').matches){move(1);return;}play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setTimeout(()=>move(1),1200);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 trial.addEventListener('change',()=>{stop();draw();});
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
