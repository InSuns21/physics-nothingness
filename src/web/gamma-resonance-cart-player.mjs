import {gammaParams,gammaState,gammaGraphic,gammaGraph,gammaOutput} from './physics/gamma-resonance-cart.mjs';
export function attachGammaPlayer(root){
 const p=gammaParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),scale=root.querySelector('[data-gamma-scale]'),button=root.querySelector('[data-play]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const theta=Number(slider.value),a=Number(scale.value);root.querySelector('[data-gamma-graphic]').innerHTML=gammaGraphic(p,theta,a);root.querySelector('[data-gamma-graph]').innerHTML=gammaGraph(p,theta,a);out.textContent=gammaOutput(gammaState(p,theta,a));}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';scale.value='1';draw();}
 slider.addEventListener('input',()=>{stop();draw();});scale.addEventListener('change',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',reset);
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=2*Math.PI)slider.value='0';const start=performance.now(),initial=Number(slider.value);button.textContent='停止';button.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(2*Math.PI,initial+2*Math.PI*(performance.now()-start)/8000));draw();if(Number(slider.value)>=2*Math.PI)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
