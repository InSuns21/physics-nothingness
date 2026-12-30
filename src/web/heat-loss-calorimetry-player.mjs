import {lossParams,lossState,lossGraphic,lossOutput} from './physics/heat-loss-calorimetry.mjs';
export function attachLossPlayer(root){
 const p=lossParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-loss-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 const draw=()=>{const s=lossState(p,Number(slider.value));graphic.innerHTML=lossGraphic(p,s);out.textContent=lossOutput(s);};
 const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');};
 slider.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(+slider.value>=p.tMax)slider.value='0';draw();const initial=+slider.value,start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const t=Math.min(p.tMax,initial+(performance.now()-start)*p.tMax/(1000*p.duration));slider.value=String(t);draw();if(t>=p.tMax)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
