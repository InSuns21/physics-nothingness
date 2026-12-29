import {pistonParams,pistonState,pistonGraphic,pistonOutput} from './physics/two-gas-piston.mjs';
export function attachPistonPlayer(root){
  const p=pistonParams(JSON.parse(root.dataset.animation)),q=s=>root.querySelector(s),slider=q('[data-time]'),btn=q('[data-play]'),out=q('[data-state]'),graphic=q('[data-piston-graphic]');
  let progress=0,playing=false,prev=null,raf=0;
  function draw(){slider.value=String(progress);graphic.innerHTML=pistonGraphic(p,progress);out.textContent=pistonOutput(pistonState(p,progress));}
  function stop(){playing=false;prev=null;cancelAnimationFrame(raf);btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  function set(g){stop();progress=g;draw();}
  function frame(now){if(!playing)return;if(prev!==null)progress=Math.min(1,progress+Math.min((now-prev)/1000,0.1)/6);prev=now;draw();if(progress>=1){stop();return;}raf=requestAnimationFrame(frame);}
  btn.addEventListener('click',()=>{if(playing){stop();return;}if(progress>=1){progress=0;draw();}playing=true;prev=null;btn.textContent='停止';btn.setAttribute('aria-pressed','true');raf=requestAnimationFrame(frame);});
  q('[data-reset]').addEventListener('click',()=>set(0));q('[data-contact]').addEventListener('click',()=>set(0.5));slider.addEventListener('input',()=>set(Math.max(0,Math.min(1,Number(slider.value)))));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches)stop();});if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  stop();draw();return stop;
}
