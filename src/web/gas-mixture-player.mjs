import {mixtureParams,mixtureState,mixtureGraphic,mixtureOutput} from './physics/gas-mixture.mjs';
export function attachMixturePlayer(root){
 const p=mixtureParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),choice=root.querySelector('[data-mixture-choice]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-mixture-graphic]');
 let raf=0,playing=false,last=0,elapsed=0;
 function draw(){const x=Number(choice.value);graphic.innerHTML=mixtureGraphic(p,x,Number(slider.value)/1000);out.textContent=mixtureOutput(mixtureState(p,x));}
 function stop(){playing=false;cancelAnimationFrame(raf);play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function tick(now){if(!playing)return;elapsed=Math.min(2,elapsed+(now-last)/2500);last=now;slider.value=String(elapsed);draw();if(elapsed>=2)stop();else raf=requestAnimationFrame(tick);}
 play.addEventListener('click',()=>{if(playing){stop();return;}if(Number(slider.value)>=2)slider.value='0';draw();playing=true;elapsed=Number(slider.value);last=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');raf=requestAnimationFrame(tick);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 slider.addEventListener('input',()=>{stop();draw();});choice.addEventListener('change',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
