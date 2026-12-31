import {wedgeParams,wedgeState,wedgeGraphic,wedgeGraph,wedgeOutput} from './physics/mec-583.mjs';
export function attachWedgePlayer(root){
 const p=wedgeParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),trial=root.querySelector('[data-trial]');
 let timer=null;
 function draw(){const z=wedgeState(p,trial.value,Number(slider.value));root.querySelector('[data-wedge-graphic]').innerHTML=wedgeGraphic(p,z);root.querySelector('[data-wedge-graph]').innerHTML=wedgeGraph(p,trial.value,z);root.querySelector('[data-state]').textContent=wedgeOutput(z);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.duration)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');const start=performance.now()-1000*Number(slider.value);timer=setInterval(()=>{slider.value=String(Math.min(p.duration,(performance.now()-start)/1000));draw();if(Number(slider.value)>=p.duration)stop();},40);});
 root.querySelector('[data-reset]').addEventListener('click',reset);trial.addEventListener('change',reset);slider.addEventListener('input',()=>{stop();draw();});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
