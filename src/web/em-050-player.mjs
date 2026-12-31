import {rotorParams,rotorState,rotorOutput,rotorMotion,rotorGraph} from './physics/em-050.mjs';
export function attachRotorPlayer(root){
 const p=rotorParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),lambda=root.querySelector('[data-lambda]'),play=root.querySelector('[data-play]');
 let timer=null;
 function draw(){const s=rotorState(p,Number(lambda.value),Number(slider.value));slider.setAttribute('aria-valuetext',Math.round(s.theta*180/Math.PI)+' 度');lambda.setAttribute('aria-valuetext',s.lambda.toFixed(2));root.querySelector('[data-motion]').innerHTML=rotorMotion(p,s);root.querySelector('[data-graph]').innerHTML=rotorGraph(p,s);root.querySelector('[data-state]').textContent=rotorOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 for(const e of [slider,lambda])e.addEventListener('input',()=>{stop();draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';const initial=Number(slider.value),start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,Math.round((initial+(performance.now()-start)/5000)*100)/100));draw();if(Number(slider.value)>=1)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw();return stop;
}
