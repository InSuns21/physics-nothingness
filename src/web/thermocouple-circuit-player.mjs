import {thermoParams,thermoState,thermoMotion,thermoGraph,thermoOutput} from './physics/thermocouple-circuit.mjs';
export function attachThermoPlayer(root){
 const p=thermoParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),load=root.querySelector('[data-load]');let timer=null;
 function draw(){const s=thermoState(p,Number(slider.value),load.value==='open'?Infinity:Number(load.value));slider.setAttribute('aria-valuetext',s.T2.toFixed(1)+' K');root.querySelector('[data-motion]').innerHTML=thermoMotion(p,s);root.querySelector('[data-graph]').innerHTML=thermoGraph(p,s);out.textContent=thermoOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value=String(p.initialT);load.value=String(p.R);draw();});
 for(const control of [slider,load])control.addEventListener('input',()=>{stop();draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxT)slider.value='0';const start=performance.now(),initial=Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.maxT,Math.round(10*(initial+p.maxT*(performance.now()-start)/(1000*p.duration)))/10));draw();if(Number(slider.value)>=p.maxT)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
