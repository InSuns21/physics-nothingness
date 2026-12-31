import {bridgeParams,bridgeState,bridgeMotion,bridgeGraph,bridgeOutput} from './physics/bridge-capacitor-load.mjs';
export function attachBridgeLoadPlayer(root){
 const p=bridgeParams(JSON.parse(root.dataset.animation)),time=root.querySelector('[data-time]'),load=root.querySelector('[data-load]'),play=root.querySelector('[data-play]');let timer=null;
 function draw(){const s=bridgeState(p,Number(load.value),Number(time.value));load.setAttribute('aria-valuetext',s.L+' Ω');time.setAttribute('aria-valuetext',s.mode);root.querySelector('[data-motion]').innerHTML=bridgeMotion(p,s);root.querySelector('[data-graph]').innerHTML=bridgeGraph(p,s);root.querySelector('[data-state]').textContent=bridgeOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 time.addEventListener('input',()=>{stop();draw();});load.addEventListener('input',()=>{stop();time.value='0';draw();});root.querySelector('[data-reset]').addEventListener('click',()=>{stop();time.value='0';load.value=String(p.initialLoad);draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(time.value)>=5){time.value='0';draw();}play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{time.value=String(Math.min(5,Number(time.value)+1));draw();if(Number(time.value)>=5)stop();},1000*p.playSeconds/5);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
