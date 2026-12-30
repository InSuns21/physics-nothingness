import {passParams,passState,passGraphic,passOutput} from './physics/doppler-pass.mjs';
export function attachPassPlayer(root){
 const p=passParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),button=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-pass-graphic]');
 let timer=null;
 const draw=()=>{const x=Number(slider.value);graphic.innerHTML=passGraphic(p,x);out.textContent=passOutput(passState(p,x));};
 function stop(){if(timer!==null)clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.xMax)slider.value=String(-p.xMax);draw();const start=performance.now(),initial=Number(slider.value);button.textContent='停止';button.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.xMax,initial+2*p.xMax*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=p.xMax)stop();},50);});
 slider.addEventListener('input',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',reset);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
