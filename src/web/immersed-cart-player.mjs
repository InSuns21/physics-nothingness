import {cartParams,cartState,cartEnd,cartGraphic,cartOutput} from './physics/immersed-cart.mjs';
export function attachCartPlayer(root){
 const p=cartParams(JSON.parse(root.dataset.animation)),sel=root.querySelector('[data-density]'),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-incline-graphic]');
 let raf=0,playing=false,last=null,t=0;
 const rho=()=>Number(sel.value);
 function draw(){const s=cartState(p,rho(),t);graphic.innerHTML=cartGraphic(p,s.x);out.textContent=cartOutput(s);slider.value=String(t);}
 function stop(){playing=false;last=null;cancelAnimationFrame(raf);btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
 function frame(now){if(!playing)return;if(last!==null)t=Math.min(cartEnd(p,rho()),t+Math.min((now-last)/1000,.1));last=now;draw();if(t>=cartEnd(p,rho()))stop();else raf=requestAnimationFrame(frame);}
 function reset(){stop();t=0;slider.max=String(cartEnd(p,rho()));draw();}
 btn.addEventListener('click',()=>{if(playing){stop();return;}if(t>=cartEnd(p,rho())){t=0;draw();}playing=true;last=null;btn.textContent='停止';btn.setAttribute('aria-pressed','true');raf=requestAnimationFrame(frame);});
 root.querySelector('[data-reset]').addEventListener('click',reset);
 sel.addEventListener('change',reset);
 slider.addEventListener('input',()=>{stop();t=Math.min(cartEnd(p,rho()),Number(slider.value));draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches)stop();});
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
