import {gasParams,gasState,gasGraphic,gasOutput} from './physics/gas-cell-fringes.mjs';
export function attachGasCellPlayer(root){
 const p=gasParams(JSON.parse(root.dataset.animation)),a=root.querySelector('[data-time]'),b=root.querySelector('[data-gas-b]'),t=root.querySelector('[data-gas-t]'),button=root.querySelector('[data-play]'),graphic=root.querySelector('[data-gas-graphic]'),out=root.querySelector('[data-state]');
 let timer=null,start=0,initial=0;
 const draw=()=>{const s=gasState(p,Number(a.value),Number(b.value),Number(t.value));graphic.innerHTML=gasGraphic(p,s);out.textContent=gasOutput(s);};
 const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');};
 const refresh=()=>{stop();draw();};
 a.addEventListener('input',refresh);b.addEventListener('input',refresh);t.addEventListener('change',refresh);
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();a.value='0';b.value='0';t.value='300';draw();});
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(a.value)>=p.p0)a.value='0';initial=Number(a.value);start=performance.now();button.textContent='停止';button.setAttribute('aria-pressed','true');timer=setInterval(()=>{const v=Math.min(p.p0,initial+(performance.now()-start)*p.p0/(1000*p.duration));a.value=String(v);draw();if(v>=p.p0)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
