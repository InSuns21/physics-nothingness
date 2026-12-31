import {kibbleParams,kibbleState,kibbleGraphics,kibbleOutput} from './physics/kibble-feedback.mjs';
export function attachKibbleFeedback(root){
 const p=kibbleParams(JSON.parse(root.dataset.animation)),q=s=>root.querySelector(s),slider=q('[data-time]'),btn=q('[data-play]'),gain=q('[data-gain]'),out=q('[data-state]'),graphic=q('[data-kibble-graphic]'),graph=q('[data-kibble-graph]');
 let timer=null;
 function draw(){const t=Number(slider.value)*p.duration,g=Number(gain.value);const [machine,plot]=kibbleGraphics(p,g,t);graphic.innerHTML=machine;graph.innerHTML=plot;out.textContent=kibbleOutput(kibbleState(p,g,t));}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');const start=performance.now()-6000*Number(slider.value);timer=setInterval(()=>{slider.value=String(Math.min(1,(performance.now()-start)/6000));draw();if(Number(slider.value)>=1)stop();},50);});
 q('[data-reset]').addEventListener('click',reset);gain.addEventListener('change',reset);slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
