import {inclineScaleParams,inclineScaleState,inclineScaleGraphic,inclineScaleOutput} from './physics/incline-scale.mjs';
export function attachInclineScalePlayer(root){
 const p=inclineScaleParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),angle=root.querySelector('[data-angle]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-scale-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const s=inclineScaleState(p,Number(slider.value),Number(angle.value));graphic.innerHTML=inclineScaleGraphic(p,s);out.textContent=inclineScaleOutput(s);slider.setAttribute('aria-valuetext',s.held?'糸で静止':s.t.toFixed(2)+' 秒');angle.setAttribute('aria-valuetext',s.theta+' 度');}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 slider.addEventListener('input',()=>{stop();draw();});angle.addEventListener('input',reset);root.querySelector('[data-reset]').addEventListener('click',reset);
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';const start=performance.now(),initial=Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,(initial+(performance.now()-start)/(1000*p.duration))));draw();if(Number(slider.value)>=1)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);draw();return stop;
}
