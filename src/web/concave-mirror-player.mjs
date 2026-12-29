import {concaveGraphic,concaveOutput} from './physics/concave-mirror.mjs';
export function attachConcavePlayer(root){
 const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),button=root.querySelector('[data-play]'),graphic=root.querySelector('[data-concave-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 const draw=()=>{const a=Number(slider.value);graphic.innerHTML=concaveGraphic(p,a);out.textContent=concaveOutput(p,a);};
 const stop=()=>{clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');};
 slider.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value=String(p.initialA);draw();});
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=70){slider.value='10';draw();}button.textContent='停止';button.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(70,Number(slider.value)+.5));draw();if(Number(slider.value)>=70)stop();},80);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
