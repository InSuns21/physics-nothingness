import {wireParams,wireState,wireGraphic,wireOutput} from './physics/parallel-wire-field.mjs';
export function attachWirePlayer(root){
 const p=wireParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),sign=root.querySelector('[data-wire-sign]'),button=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-wire-graphic]');
 let timer=null;
 const draw=()=>{const z=Number(slider.value),sg=Number(sign.value);graphic.innerHTML=wireGraphic(p,z,sg);out.textContent=wireOutput(wireState(p,z,sg));};
 function stop(){if(timer!==null)clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0.5';sign.value='1';draw();}
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.max)slider.value=String(p.min);draw();const start=performance.now(),initial=Number(slider.value);button.textContent='停止';button.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.max,initial+(p.max-p.min)*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=p.max)stop();},50);});
 slider.addEventListener('input',()=>{stop();draw();});sign.addEventListener('change',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',reset);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
