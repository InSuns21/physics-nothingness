import {cycleParams,cycleState,cycleGraphic,cycleOutput} from './physics/rectangular-cycle.mjs';
export function attachCyclePlayer(root){
 const p=cycleParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),choice=root.querySelector('[data-cycle-choice]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-cycle-graphic]');
 let timer=null;
 function draw(){const index=Number(choice.value),s=cycleState(p,index,Number(slider.value));graphic.innerHTML=cycleGraphic(p,index,s);out.textContent=cycleOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(t){stop();slider.value=String(t);draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=4)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-1000*p.duration*Number(slider.value)/4;timer=setInterval(()=>{slider.value=String(Math.min(4,4*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=4)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 root.querySelector('[data-cycle-end]').addEventListener('click',()=>move(4));
 slider.addEventListener('input',()=>{stop();draw();});
 choice.addEventListener('change',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
