import {diamondParams,diamondState,diamondMotion,diamondGraph,diamondOutput} from './physics/diamond-capacitor.mjs';
export function attachDiamondPlayer(root){
 const p=diamondParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]');
 const omega=Math.sqrt(p.alpha*p.V*p.V/p.m),T=2*Math.PI/omega;
 let timer=null;
 const draw=()=>{const s=diamondState(p,Number(slider.value));root.querySelector('[data-motion]').innerHTML=diamondMotion(p,s);root.querySelector('[data-graph]').innerHTML=diamondGraph(p,s);out.textContent=diamondOutput(s);slider.setAttribute('aria-valuetext',(s.x*100).toFixed(1)+' cm');};
 const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');};
 slider.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value=String(p.b);draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}slider.value=String(p.b);draw();const start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const t=Math.min(T,(performance.now()-start)/1000);slider.value=String(p.b*Math.cos(omega*t));draw();if(t>=T)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);draw();return stop;
}
