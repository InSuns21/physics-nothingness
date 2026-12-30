import {cyclotronParams,cyclotronState,cyclotronGraphic,cyclotronOutput} from './physics/cyclotron-count.mjs';
export function attachCyclotronPlayer(root){
 const p=cyclotronParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),mode=root.querySelector('[data-cyclotron-mode]'),button=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-cyclotron-graphic]');
 let timer=null;
 function draw(){const s=Number(slider.value),miss=mode.value==='miss';graphic.innerHTML=cyclotronGraphic(p,s,miss);out.textContent=cyclotronOutput(cyclotronState(p,s,miss));}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';mode.value='normal';draw();}
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.max)slider.value='0';draw();const initial=Number(slider.value),start=performance.now();button.textContent='停止';button.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.max,initial+p.max*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=p.max)stop();},50);});
 slider.addEventListener('input',()=>{stop();draw();});mode.addEventListener('change',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',reset);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
