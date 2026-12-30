import {capillaryParams,capillaryState,capillaryGraphic,capillaryGraph,capillaryOutput} from './physics/capillary-rise.mjs';
export function attachCapillaryPlayer(root){
 const p=capillaryParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),radius=root.querySelector('[data-cap-radius]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-cap-graphic]'),graph=root.querySelector('[data-cap-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 const draw=()=>{const s=capillaryState(p,+radius.value,+slider.value);graphic.innerHTML=capillaryGraphic(p,s);graph.innerHTML=capillaryGraph(p,s);out.textContent=capillaryOutput(s);};
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='角度を変える';play.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';radius.value='1';draw();}
 slider.addEventListener('input',()=>{stop();draw();});radius.addEventListener('change',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',reset);
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(+slider.value>=180)slider.value='0';play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=Math.min(180,+slider.value+1);draw();if(+slider.value>=180)stop();},35);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',()=>{if(!root.closest('details').open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw();return stop;
}
