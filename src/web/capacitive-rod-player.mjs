import {rodParams,rodState,rodGraphic,rodGraph,rodOutput} from './physics/capacitive-rod.mjs';
export function attachRodPlayer(root){
 const p=rodParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),capacity=root.querySelector('[data-rod-capacity]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-rod-graphic]'),graph=root.querySelector('[data-rod-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 const draw=()=>{const h=rodState(p,+capacity.value,+slider.value);graphic.innerHTML=rodGraphic(p,h);graph.innerHTML=rodGraph(p,h);out.textContent=rodOutput(h);};
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 slider.addEventListener('input',()=>{stop();draw();});capacity.addEventListener('change',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',reset);
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(+slider.value>=4)reset();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=Math.min(4,+slider.value+.025).toFixed(3);draw();if(+slider.value>=4)stop();},25);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',()=>{if(!root.closest('details').open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw();return stop;
}
