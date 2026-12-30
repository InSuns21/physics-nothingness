import {slabParams,slabState,slabGraphic,slabOutput} from './physics/charged-slab.mjs';
export function attachSlabPlayer(root){
 const p=slabParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),mode=root.querySelector('[data-slab-mode]'),play=root.querySelector('[data-play]'),g=root.querySelector('[data-slab-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 const draw=()=>{const s=slabState(p,Number(slider.value),mode.value);g.innerHTML=slabGraphic(p,s);out.textContent=slabOutput(s);};
 const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');};
 slider.addEventListener('input',()=>{stop();draw();});
 mode.addEventListener('change',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(+slider.value>=1)slider.value='0';draw();const initial=+slider.value,start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const t=Math.min(1,initial+(performance.now()-start)*1/(1000*p.duration));slider.value=String(t);draw();if(t>=1)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
