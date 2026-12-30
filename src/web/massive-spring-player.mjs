import {massiveParams,massiveState,massiveGraphic,massiveGraph,massiveOutput} from './physics/massive-spring.mjs';
export function attachMassivePlayer(root){
 const raw=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),mode=root.querySelector('[data-massive-mass]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),device=root.querySelector('[data-massive-device]'),graph=root.querySelector('[data-massive-graph]');
 let p=massiveParams(raw),timer=null;
 function draw(){const s=massiveState(p,Number(slider.value));device.innerHTML=massiveGraphic(p,s);graph.innerHTML=massiveGraph(p);out.textContent=massiveOutput(p,s);slider.setAttribute('aria-valuetext',s.t.toFixed(2)+' 秒');}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 slider.addEventListener('input',()=>{stop();draw();});mode.addEventListener('change',()=>{p=massiveParams(raw,Number(mode.value));reset();});root.querySelector('[data-reset]').addEventListener('click',reset);
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';const start=performance.now(),initial=Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,initial+(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=1)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);draw();return stop;
}
