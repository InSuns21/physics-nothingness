import {calorimetryParams,calorimetryState,calorimetryGraphic,calorimetryOutput} from './physics/circuit-calorimetry.mjs';
export function attachCalorimetryPlayer(root){
 const p=calorimetryParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),mode=root.querySelector('[data-calorimetry-mode]'),play=root.querySelector('[data-play]'),g=root.querySelector('[data-calorimetry-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 const draw=()=>{const s=calorimetryState(p,Number(slider.value),mode.value);g.innerHTML=calorimetryGraphic(p,s);out.textContent=calorimetryOutput(s);};
 const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');};
 slider.addEventListener('input',()=>{stop();draw();});
 mode.addEventListener('change',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(+slider.value>=p.tMax)slider.value='0';draw();const initial=+slider.value,start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const t=Math.min(p.tMax,initial+(performance.now()-start)*p.tMax/(1000*p.duration));slider.value=String(t);draw();if(t>=p.tMax)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
