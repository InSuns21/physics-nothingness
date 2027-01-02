import {slopeParams,slopeState,slopeGraphic,slopeGraph,slopeOutput} from './physics/em-268.mjs';
export function attachSlopePlayer(root){
 const p=slopeParams(JSON.parse(root.dataset.animation)),time=root.querySelector('[data-time]'),res=root.querySelector('[data-resistance]'),play=root.querySelector('[data-play]');let timer=null;
 function draw(){const s=slopeState(p,Number(res.value),Number(time.value));root.querySelector('[data-device]').innerHTML=slopeGraphic(s);root.querySelector('[data-graph]').innerHTML=slopeGraph(p,s);root.querySelector('[data-state]').textContent=slopeOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function reset(){stop();time.value='0';draw();}
 time.addEventListener('input',()=>{stop();draw();});res.addEventListener('change',reset);root.querySelector('[data-reset]').addEventListener('click',reset);
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(time.value)>=p.duration)time.value='0';play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-Number(time.value)*5000;timer=setInterval(()=>{time.value=String(Math.min(p.duration,(performance.now()-start)/5000));draw();if(Number(time.value)>=p.duration)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw();return stop;
}
