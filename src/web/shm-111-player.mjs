import {params,trajectory,state,output,motion,graph} from './physics/shm-111.mjs';
export function attachPlayer(root){
  const p=params(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),coupling=root.querySelector('[data-coupling]'),sym=root.querySelector('[data-symmetry]');
  let frame=null,start=null,from=0,tr;
  function rebuild(){tr=trajectory(p,{k0:Number(coupling.value),symmetricMode:sym.value==='equal'});}
  function draw(){const s=state(tr,Number(slider.value));slider.setAttribute('aria-valuetext',s.t.toFixed(2)+' 秒');root.querySelector('[data-motion]').innerHTML=motion(p,s);root.querySelector('[data-graph]').innerHTML=graph(tr,s);root.querySelector('[data-state]').textContent=output(s,tr);}
  function stop(){if(frame!==null)cancelAnimationFrame(frame);frame=null;start=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
  function tick(now){if(start===null)start=now;const f=Math.min(1,from+(now-start)/(p.duration*1000));slider.value=String(f);draw();if(f>=1)stop();else frame=requestAnimationFrame(tick);}
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';coupling.value=String(p.k0);sym.value='different';rebuild();draw();});
  slider.addEventListener('input',()=>{stop();draw();});
  for(const el of [coupling,sym])el.addEventListener('change',()=>{stop();rebuild();draw();});
  play.addEventListener('click',()=>{if(frame!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';from=Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');frame=requestAnimationFrame(tick);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);rebuild();draw();return stop;
}
