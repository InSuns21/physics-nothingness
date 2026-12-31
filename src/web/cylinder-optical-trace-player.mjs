import {traceParams,traceState,traceMotion,traceGraph,traceOutput} from './physics/cylinder-optical-trace.mjs';
export function attachCylinderTracePlayer(root){
 const p=traceParams(JSON.parse(root.dataset.animation)),rate=root.querySelector('[data-rate]'),time=root.querySelector('[data-time]'),play=root.querySelector('[data-play]');let timer=null;
 function draw(){const s=traceState(p,Number(rate.value),Number(time.value));rate.setAttribute('aria-valuetext',s.n.toFixed(1)+' 回/秒');time.setAttribute('aria-valuetext',s.t.toFixed(3)+' 秒');root.querySelector('[data-motion]').innerHTML=traceMotion(p,s);root.querySelector('[data-graph]').innerHTML=traceGraph(p,s);root.querySelector('[data-state]').textContent=traceOutput(s,p);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 rate.addEventListener('input',()=>{stop();time.value='0';draw();});
 time.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();rate.value=String(p.initialRate);time.value='0';draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(time.value)>=p.duration)time.value='0';const start=performance.now(),initial=Number(time.value);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{time.value=String(Math.min(p.duration,Math.round(1000*(initial+p.duration*(performance.now()-start)/(1000*p.playSeconds)))/1000));draw();if(Number(time.value)>=p.duration)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
