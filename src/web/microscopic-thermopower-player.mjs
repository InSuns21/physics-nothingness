import {microscopicParams,microscopicState,microscopicMotion,microscopicGraph,microscopicOutput} from './physics/microscopic-thermopower.mjs';
export function attachMicroscopicPlayer(root){
 const p=microscopicParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]');let timer=null;
 function draw(){const s=microscopicState(p,Number(slider.value));slider.setAttribute('aria-valuetext',s.d.toFixed(1)+' K');root.querySelector('[data-motion]').innerHTML=microscopicMotion(p,s);root.querySelector('[data-graph]').innerHTML=microscopicGraph(p,s);out.textContent=microscopicOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value=String(p.initialDelta);draw();});
 slider.addEventListener('input',()=>{stop();draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxDelta)slider.value='0';const start=performance.now(),initial=Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.maxDelta,Math.round(10*(initial+p.maxDelta*(performance.now()-start)/(1000*p.duration)))/10));draw();if(Number(slider.value)>=p.maxDelta)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
