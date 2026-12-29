import {xrayParams,xrayState,xrayGraphic,xrayOutput} from './physics/xray-spectrum.mjs';
export function attachXrayPlayer(root){
  const p=xrayParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),metal=root.querySelector('[data-xray-metal]'),button=root.querySelector('[data-play]'),graphic=root.querySelector('[data-xray-graphic]'),out=root.querySelector('[data-state]'),max=p.maxV-p.minV;
  let timer=null,start=0,initial=0;
  const draw=()=>{const s=xrayState(p,Number(slider.value),metal.value);graphic.innerHTML=xrayGraphic(p,s);out.textContent=xrayOutput(s);};
  const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');};
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
  slider.addEventListener('input',()=>{stop();draw();});
  metal.addEventListener('change',()=>{stop();draw();});
  button.addEventListener('click',()=>{
    if(timer!==null){stop();return;}
    if(Number(slider.value)>=max)slider.value='0';
    initial=Number(slider.value);start=performance.now();button.textContent='停止';button.setAttribute('aria-pressed','true');
    timer=setInterval(()=>{const d=Math.min(max,initial+(performance.now()-start)*max/(1000*p.duration));slider.value=String(d);draw();if(d>=max)stop();},50);
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  return stop;
}
