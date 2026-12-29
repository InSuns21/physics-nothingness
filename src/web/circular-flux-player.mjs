import {circularGraphic,circularOutput,circularState} from './physics/circular-flux.mjs';
export function attachCircularPlayer(root){
  const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-circular-graphic]');
  const mode=root.querySelector('[data-trial]');let timer=null;
  const draw=()=>{const z=Number(slider.value)/100;graphic.innerHTML=circularGraphic(p,mode.value,z);out.textContent=circularOutput(circularState(p,mode.value,z));};
  function stop(){clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
  btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)===100){slider.value='0';draw();}btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(100,Number(slider.value)+1));draw();if(Number(slider.value)===100)stop();},100);});
  mode.addEventListener('change',()=>{stop();slider.value='0';draw();});
  slider.addEventListener('input',()=>{stop();draw();});
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
