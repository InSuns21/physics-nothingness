import {bathParams,bathState,bathGraphic,bathOutput} from './physics/bath-float.mjs';
export function attachBathPlayer(root){
 const p=bathParams(JSON.parse(root.dataset.animation)),q=s=>root.querySelector(s),slider=q('[data-time]'),btn=q('[data-play]'),out=q('[data-state]'),motion=q('[data-bath-motion]');
 let timer=null;
 function draw(){const s=bathState(p,Number(slider.value)*p.T);motion.innerHTML=bathGraphic(p,s);out.textContent=bathOutput(s);slider.setAttribute('aria-valuetext',s.t.toFixed(3)+' 秒');}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
 btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,Number(slider.value)+.01));draw();if(Number(slider.value)>=1)stop();},40);});
 q('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});slider.addEventListener('input',()=>{stop();draw();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);draw();return stop;
}
