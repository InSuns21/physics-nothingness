import {transmissionParams,transmissionState,transmissionGraphic,transmissionOutput} from './physics/transformer-transmission.mjs';
export function attachTransmissionPlayer(root){
 const p=transmissionParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),mode=root.querySelector('[data-transmission-mode]'),play=root.querySelector('[data-play]'),g=root.querySelector('[data-transmission-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 const draw=()=>{const s=transmissionState(p,1+Number(slider.value),mode.value);g.innerHTML=transmissionGraphic(p,s);out.textContent=transmissionOutput(s);slider.setAttribute('aria-valuetext','巻数比 '+s.k.toFixed(2));};
 const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');};
 slider.addEventListener('input',()=>{stop();draw();});mode.addEventListener('change',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxK-1)slider.value='0';const initial=Number(slider.value),start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const t=Math.min(p.maxK-1,initial+(performance.now()-start)*(p.maxK-1)/(1000*p.duration));slider.value=String(t);draw();if(t>=p.maxK-1)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw();return stop;
}
