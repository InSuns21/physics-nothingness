import {params,state,output,motion,bars} from './physics/em-043.mjs';
export function attachPlayer(root){
  const p=params(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]');let timer=null;
  function draw(){const s=state(p,Number(slider.value));slider.setAttribute('aria-valuetext',s.name);root.querySelector('[data-motion]').innerHTML=motion(s);root.querySelector('[data-graph]').innerHTML=bars(p,s);root.querySelector('[data-state]').textContent=output(s);}
  function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
  slider.addEventListener('input',()=>{stop();draw();});
  play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=8){slider.value='0';draw();}play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Number(slider.value)+1);draw();if(Number(slider.value)>=8)stop();},p.duration*1000/8);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);draw();return stop;
}
