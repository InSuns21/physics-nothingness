import {gasSpringParams,gasSpringGraphic,gasSpringOutput} from './physics/gas-spring.mjs';
export function attachGasSpringPlayer(root){
 const p=gasSpringParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-gas-spring-graphic]');
 let timer=null;
 function draw(){const t=Number(slider.value);graphic.innerHTML=gasSpringGraphic(p,t);out.textContent=gasSpringOutput(p,t);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=.18)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(180,Math.round(Number(slider.value)*1000)+1)/1000);draw();if(Number(slider.value)>=.18)stop();},45);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
