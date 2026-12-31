import {pinParams,pinTrajectory,pinState,pinMotion,pinOutput} from './physics/mec-281.mjs';
export function attachPinPlayer(root){
 let p=pinParams(JSON.parse(root.dataset.animation));const base={...p},alpha=root.querySelector('[data-alpha]'),mode=root.querySelector('[data-mode]'),e=root.querySelector('[data-e]'),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]');
 let tr=pinTrajectory(p),timer=null;
 function draw(){const s=pinState(p,tr,tr.duration*Number(slider.value)/1000);slider.setAttribute('aria-valuetext',s.t.toFixed(3)+' s');root.querySelector('[data-motion]').innerHTML=pinMotion(p,tr,s);root.querySelector('[data-state]').textContent=pinOutput(tr,s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function reset(){stop();e.disabled=mode.value==='single';alpha.disabled=e.disabled;p=pinParams({...base,alpha:Number(alpha.value)});root.querySelector('[data-alpha-value]').textContent=Number(alpha.value).toFixed(2);root.querySelector('[data-e-value]').textContent=Number(e.value).toFixed(2);tr=pinTrajectory(p,e.disabled?null:Number(e.value));slider.value='0';draw();}
 mode.addEventListener('change',reset);e.addEventListener('input',reset);alpha.addEventListener('input',reset);root.querySelector('[data-reset]').addEventListener('click',reset);
 slider.addEventListener('input',()=>{stop();draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1000)slider.value='0';const initial=Number(slider.value),start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1000,Math.round(initial+(performance.now()-start)*1000/(tr.duration*1000))));draw();if(Number(slider.value)>=1000)stop();},25);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',ev=>{if(!ev.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 reset();return stop;
}
