import {cartParams,cartDevice,cartOutput} from './physics/accelerating-cart-hill.mjs';
export function attachCartHillPlayer(root){
 const p=cartParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),device=root.querySelector('[data-cart-device]'),out=root.querySelector('[data-state]');
 let timer=null;
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function draw(q){slider.value=String(q);device.innerHTML=cartDevice(p,q);out.textContent=cartOutput(p,q);}
 function move(q){stop();draw(q);}
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 root.querySelector('[data-cart-q]').addEventListener('click',()=>move(p.tQ/p.end));
 root.querySelector('[data-cart-r]').addEventListener('click',()=>move(p.tR/p.end));
 slider.addEventListener('input',()=>move(Number(slider.value)));
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)draw(0);const start=performance.now()-Number(slider.value)*1000*p.duration;play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const q=Math.min(1,(performance.now()-start)/(1000*p.duration));draw(q);if(q>=1)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.currentTarget.open)stop();});
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);return stop;
}
