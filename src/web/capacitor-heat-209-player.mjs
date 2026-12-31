import {params,state,motion,output} from './physics/capacitor-heat-209.mjs';
export function attachCapacitorHeat209(root){
 const p=params(JSON.parse(root.dataset.animation)),time=root.querySelector('[data-time]'),play=root.querySelector('[data-play]');let timer=null;
 function draw(){const s=state(p,Number(time.value));time.setAttribute('aria-valuetext',s.mode);root.querySelector('[data-motion]').innerHTML=motion(s);root.querySelector('[data-state]').textContent=output(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 time.addEventListener('input',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',()=>{stop();time.value='0';draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(time.value)>=7){time.value='0';draw();}play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{time.value=String(Math.min(7,Number(time.value)+1));draw();if(Number(time.value)>=7)stop();},1000*p.playSeconds/7);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
