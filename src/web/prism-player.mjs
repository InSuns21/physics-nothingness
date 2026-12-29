import {prismParams,prismGraphic,prismGraph,prismOutput} from './physics/prism-deviation.mjs';
export function attachPrismPlayer(root){
  const p=prismParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-prism-graphic]');
  let timer=null;
  function draw(){const r=Number(slider.value);graphic.innerHTML=prismGraphic(p.n,r)+prismGraph(p,r);out.textContent=prismOutput(p,r);}
  function stop(){clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)===p.max){slider.value=String(p.min);draw();}btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.max,Number(slider.value)+1));draw();if(Number(slider.value)===p.max)stop();},250);});
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value=String(p.start);draw();});
  slider.addEventListener('input',()=>{stop();draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
