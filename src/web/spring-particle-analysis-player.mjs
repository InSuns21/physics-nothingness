import {springParams,springGraphic,springOutput} from './physics/spring-particle-analysis.mjs';
export function attachSpringParticlePlayer(root){
 const p=springParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),field=root.querySelector('[data-spring-field]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-spring-graphic]');let timer=null;
 function draw(){const t=Number(slider.value),k=Number(field.value);graphic.innerHTML=springGraphic(p,k,t);out.textContent=springOutput(p,k,t);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';field.value='1';draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=12)slider.value='0';const initial=Number(slider.value),start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(12,initial+(performance.now()-start)/600));draw();if(Number(slider.value)>=12)stop();},50);});
 slider.addEventListener('input',()=>{stop();draw();});field.addEventListener('change',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',reset);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
