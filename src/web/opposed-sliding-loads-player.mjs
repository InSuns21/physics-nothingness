import {opposedParams,opposedState,opposedMotion,opposedGraph,opposedOutput} from './physics/opposed-sliding-loads.mjs';
export function attachOpposedPlayer(root){
 const p=opposedParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),motion=root.querySelector('[data-opposed-motion]'),graph=root.querySelector('[data-opposed-graph]');let timer=null;
 function draw(){const s=opposedState(p,Number(slider.value));slider.setAttribute('aria-valuetext',s.t.toFixed(2)+' s');motion.innerHTML=opposedMotion(p,s);graph.innerHTML=opposedGraph(p,s);out.textContent=opposedOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 slider.addEventListener('input',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',reset);
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.duration)slider.value='0';const start=performance.now(),initial=Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.duration,Math.round(100*(initial+(performance.now()-start)/2500))/100));draw();if(Number(slider.value)>=p.duration)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
