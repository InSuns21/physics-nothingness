import {contactParams,contactState,contactGraphic,contactProfile,contactOutput} from './physics/contact-thermal-resistance.mjs';
export function attachContactThermalPlayer(root){
 const p=contactParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-contact-graphic]'),profile=root.querySelector('[data-contact-profile]'),out=root.querySelector('[data-state]');
 let timer=null;
 const draw=()=>{const s=contactState(p,Number(slider.value));graphic.innerHTML=contactGraphic(p,s);profile.innerHTML=contactProfile(p,s);out.textContent=contactOutput(s);};
 const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');};
 slider.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value=String(p.minCm);draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(+slider.value>=p.maxCm)slider.value=String(p.minCm);draw();const initial=+slider.value,start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const cm=Math.min(p.maxCm,initial+(performance.now()-start)*(p.maxCm-p.minCm)/(1000*p.duration));slider.value=String(cm);draw();if(cm>=p.maxCm)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
