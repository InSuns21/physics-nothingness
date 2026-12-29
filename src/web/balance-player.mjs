import {balanceParams,balanceState,balanceGraphic,balanceOutput} from './physics/balance-calibration.mjs';
export function attachBalancePlayer(root){
 const p=balanceParams(JSON.parse(root.dataset.animation)),q=s=>root.querySelector(s),slider=q('[data-time]'),btn=q('[data-play]'),mode=q('[data-mode]'),speed=q('[data-speed]'),ratio=q('[data-ratio]'),loaded=q('[data-loaded]'),out=q('[data-state]'),graphic=q('[data-balance-graphic]');
 let timer=null;
 function draw(){const args=[p,mode.value,Number(speed.value),Number(ratio.value),loaded.checked,Number(slider.value)];graphic.innerHTML=balanceGraphic(...args);out.textContent=balanceOutput(balanceState(...args));}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 function switchMode(){const force=mode.value==='force';speed.disabled=force;ratio.disabled=!force;loaded.disabled=!force;slider.disabled=force;btn.disabled=force;reset();}
 btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';draw();btn.textContent='停止';btn.setAttribute('aria-pressed','true');const start=performance.now()-1000*p.duration*Number(slider.value);timer=setInterval(()=>{slider.value=String(Math.min(1,(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=1)stop();},50);});
 q('[data-reset]').addEventListener('click',reset);mode.addEventListener('change',switchMode);for(const el of [speed,ratio,loaded])el.addEventListener('change',reset);slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
