import {springDropParams,springDropState,springDropGraphic,springDropOutput} from './physics/spring-drop.mjs';
export function attachSpringDropPlayer(root){
 const params=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),trial=root.querySelector('[data-trial]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-spring-graphic]');
 let p=springDropParams(params),timer=null;
 function draw(){const t=Number(slider.value);graphic.innerHTML=springDropGraphic(p,t);out.textContent=springDropOutput(springDropState(p,t));}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
 function seek(t){stop();slider.value=String(t);draw();}
 trial.addEventListener('change',()=>{p=springDropParams(params,trial.value);slider.max=String(p.total);seek(0);});
 btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.total)slider.value='0';btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.total,Number(slider.value)+.005));draw();if(Number(slider.value)>=p.total)stop();},30);});
 root.querySelector('[data-reset]').addEventListener('click',()=>seek(0));root.querySelector('[data-peak]').addEventListener('click',()=>seek(p.total));
 slider.addEventListener('input',()=>{stop();draw();});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
