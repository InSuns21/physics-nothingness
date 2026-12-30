import {bridgeParams,bridgeState,bridgeGraphic,bridgeOutput} from './physics/dual-null-bridge.mjs';
export function attachBridgePlayer(root){
 const p=bridgeParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),mode=root.querySelector('[data-bridge-switch]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-bridge-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){
  const s=bridgeState(p,Number(slider.value),mode.value==='closed');
  slider.setAttribute('aria-valuetext',s.r.toFixed(3));graphic.innerHTML=bridgeGraphic(s);out.textContent=bridgeOutput(s);
 }
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{
  if(timer!==null){stop();return;}
  if(Number(slider.value)>=p.maxTick)slider.value=String(p.minTick);
  draw();const start=performance.now(),initial=Number(slider.value);
  play.textContent='停止';play.setAttribute('aria-pressed','true');
  timer=setInterval(()=>{slider.value=String(Math.min(p.maxTick,Math.floor(initial+(p.maxTick-p.minTick)*(performance.now()-start)/(1000*p.duration))));draw();if(Number(slider.value)>=p.maxTick)stop();},50);
 });
 slider.addEventListener('input',()=>{stop();draw();});
 mode.addEventListener('change',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value=String(p.initialTick);mode.value='open';draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
