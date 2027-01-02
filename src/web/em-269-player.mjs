import {plateParams,plateState,plateGraphic,plateGraph,plateOutput} from './physics/em-269.mjs';
export function attachPlatePlayer(root){
 const p=plateParams(JSON.parse(root.dataset.animation)),mode=root.querySelector('[data-mode]'),slider=root.querySelector('[data-time]'),button=root.querySelector('[data-play]'),plates=root.querySelector('[data-plates]'),graph=root.querySelector('[data-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const t=Number(slider.value),s=plateState(p,mode.value,t);plates.innerHTML=plateGraphic(p,s);graph.innerHTML=plateGraph(p,mode.value,t);out.textContent=plateOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 mode.addEventListener('change',reset);slider.addEventListener('input',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',reset);
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.duration)slider.value='0';button.textContent='停止';button.setAttribute('aria-pressed','true');const start=performance.now()-Number(slider.value)*1000;timer=setInterval(()=>{slider.value=String(Math.min(p.duration,(performance.now()-start)/1000));draw();if(Number(slider.value)>=p.duration)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw();return stop;
}
