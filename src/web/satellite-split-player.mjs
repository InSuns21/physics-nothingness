import {splitParams,splitTrial,splitGraphic,splitOutput} from './physics/satellite-split.mjs';
export function attachSplitPlayer(root){
 const p=splitParams(JSON.parse(root.dataset.animation)),q=s=>root.querySelector(s),select=q('[data-split-trial]'),slider=q('[data-time]'),button=q('[data-play]'),out=q('[data-state]'),graphic=q('[data-split-graphic]');
 let trial=splitTrial(p,p.trials[Number(select.value)]),timer=null;
 function draw(){const i=Math.min(1600,Math.max(0,Math.round(Number(slider.value)*200)));graphic.innerHTML=splitGraphic(p,trial,i);out.textContent=splitOutput(trial,i);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=8)slider.value='0';button.textContent='停止';button.setAttribute('aria-pressed','true');const start=performance.now()-Number(slider.value)*p.duration*125;timer=setInterval(()=>{slider.value=String(Math.min(8,(performance.now()-start)*8/(p.duration*1000)));draw();if(Number(slider.value)>=8)stop();},50);});
 q('[data-reset]').addEventListener('click',reset);select.addEventListener('change',()=>{trial=splitTrial(p,p.trials[Number(select.value)]);reset();});slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
