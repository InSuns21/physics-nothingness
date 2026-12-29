import {contactParams,contactState,contactGraphic,contactOutput} from './physics/resistor-contacts.mjs';
export function attachContactPlayer(root){
 const p=contactParams(JSON.parse(root.dataset.animation)),xs=root.querySelector('[data-contact-x]'),ys=root.querySelector('[data-contact-y]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-contact-graphic]');
 let raf=0,playing=false,last=null,x=Number(xs.value);
 function draw(){const y=Number(ys.value);graphic.innerHTML=contactGraphic(p,x,y,true);out.textContent=contactOutput(contactState(p,x,y));xs.value=String(x);}
 function stop(){playing=false;last=null;cancelAnimationFrame(raf);btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
 function frame(now){if(!playing)return;if(last!==null)x=Math.min(p.LA,x+.12*Math.min((now-last)/1000,.1));last=now;draw();if(x>=p.LA)stop();else raf=requestAnimationFrame(frame);}
 btn.addEventListener('click',()=>{if(playing){stop();return;}if(x>=p.LA)x=0;draw();playing=true;last=null;btn.textContent='停止';btn.setAttribute('aria-pressed','true');raf=requestAnimationFrame(frame);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();x=.1;ys.value='.6';draw();});
 xs.addEventListener('input',()=>{stop();x=Number(xs.value);draw();});ys.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches)stop();});
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
