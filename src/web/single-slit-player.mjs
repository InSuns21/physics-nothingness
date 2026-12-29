import {slitGraphic,slitOutput} from './physics/single-slit.mjs';
export function attachSlitPlayer(root){
 const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),button=root.querySelector('[data-play]'),graphic=root.querySelector('[data-slit-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 const draw=()=>{const w=Number(slider.value);graphic.innerHTML=slitGraphic(p,w);out.textContent=slitOutput(p,w);};
 const stop=()=>{clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');};
 slider.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value=String(p.initialWidth);draw();});
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)<=.15){slider.value='.45';draw();}button.textContent='停止';button.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.max(.15,Math.round((Number(slider.value)-.01)*100)/100));draw();if(Number(slider.value)<=.15)stop();},120);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
