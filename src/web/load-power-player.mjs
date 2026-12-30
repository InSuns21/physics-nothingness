import {powerParams,powerState,powerGraphic,powerOutput} from './physics/load-power.mjs';
export function attachPowerPlayer(root){
 const p=powerParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-power-graphic]');
 let timer=null;
 function draw(){const s=powerState(p,Number(slider.value));graphic.innerHTML=powerGraphic(p,s);out.textContent=powerOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(x){stop();slider.value=String(x);draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=4)slider.value='0.01';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-1000*p.duration*(Number(slider.value)-0.01)/3.99;timer=setInterval(()=>{slider.value=String(Math.min(4,0.01+3.99*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=4)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(1));
 root.querySelector('[data-power-low]').addEventListener('click',()=>move(1/3));
 root.querySelector('[data-power-high]').addEventListener('click',()=>move(3));
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
