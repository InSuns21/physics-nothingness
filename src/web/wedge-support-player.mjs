import {wedgeState,cylinderFbd,wedgeGraph,wedgeOutput} from './physics/wedge-support.mjs';
export function attachWedgePlayer(root){
 const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),force=root.querySelector('[data-wedge-force]'),graph=root.querySelector('[data-wedge-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const F=Number(slider.value),s=wedgeState(p,F);slider.setAttribute('aria-valuetext',F.toFixed(1)+' N');force.innerHTML=cylinderFbd(p,s);graph.innerHTML=wedgeGraph(p,F);out.textContent=wedgeOutput(s)}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false')}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=Number(slider.max))slider.value=slider.min;draw();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(Number(slider.max),Number(slider.value)+.5));draw();if(Number(slider.value)>=Number(slider.max))stop()},1000*p.duration/80)});
 slider.addEventListener('input',()=>{stop();draw()});root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw()});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop()});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop()}).observe(root);return stop;
}
