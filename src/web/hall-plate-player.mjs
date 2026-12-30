import {hallParams,hallState,hallGraphic,hallOutput} from './physics/hall-plate.mjs';
export function attachHallPlayer(root){
 const p=hallParams(JSON.parse(root.dataset.animation)),q=s=>root.querySelector(s),slider=q('[data-time]'),play=q('[data-play]'),out=q('[data-state]'),graphic=q('[data-hall-graphic]'),reverse=q('[data-hall-reverse]');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let timer=null,dir=1;
 function draw(){const B=Number(slider.value);graphic.innerHTML=hallGraphic(p,B,dir);out.textContent=hallOutput(hallState(p,B,dir));reverse.setAttribute('aria-pressed',String(dir===-1));}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(reduced.matches)return;if(Number(slider.value)>=p.maxB)slider.value=String(-p.maxB);draw();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.maxB,Number(slider.value)+p.maxB/50));draw();if(Number(slider.value)>=p.maxB)stop();},65);});
 q('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';dir=1;draw();});
 reverse.addEventListener('click',()=>{stop();dir=-dir;draw();});slider.addEventListener('input',()=>{stop();draw();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 function motionChanged(){if(reduced.matches)stop();play.disabled=reduced.matches;}
 reduced.addEventListener('change',motionChanged);motionChanged();
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 stop();draw();return stop;
}
