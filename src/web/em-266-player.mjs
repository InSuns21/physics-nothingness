import {dynamoParams,dynamoState,dynamoGraph,dynamoOutput,rotorGraphic} from './physics/em-266.mjs';
export function attachDynamoPlayer(root){
 const p=dynamoParams(JSON.parse(root.dataset.animation)),speed=root.querySelector('[data-speed]'),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),rotor=root.querySelector('[data-rotor]'),graph=root.querySelector('[data-graph]'),out=root.querySelector('[data-state]'),label=root.querySelector('[data-speed-label]');
 let timer=null;
 function draw(updateGraph=false){
  const v=Number(speed.value),s=dynamoState(p,v,Number(slider.value));rotor.innerHTML=rotorGraphic(s.angle);
  if(updateGraph){graph.innerHTML=dynamoGraph(p,v);out.textContent=dynamoOutput(s);label.textContent=v.toFixed(1)+' m/s';}
  btn.disabled=v===0;slider.disabled=v===0;
 }
 function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw(true);}
 speed.addEventListener('input',reset);slider.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',reset);
 btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(speed.value)===0)return;if(Number(slider.value)>=1)slider.value='0';btn.textContent='停止';btn.setAttribute('aria-pressed','true');const duration=p.duration*p.vHalf/Number(speed.value),start=performance.now()-duration*1000*Number(slider.value);timer=setInterval(()=>{slider.value=String(Math.min(1,(performance.now()-start)/(duration*1000)));draw();if(Number(slider.value)>=1)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw(true);return stop;
}
