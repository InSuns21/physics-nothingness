import {latitudeParams,latitudeState,latitudeGraphic,latitudeOutput} from './physics/latitude-plumb.mjs';
export function attachLatitudePlayer(root){
 const p=latitudeParams(JSON.parse(root.dataset.animation)),q=s=>root.querySelector(s),slider=q('[data-time]'),play=q('[data-play]'),out=q('[data-state]'),graphic=q('[data-latitude-graphic]');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let timer=null;
 function draw(){const d=Number(slider.value);graphic.innerHTML=latitudeGraphic(p,d);out.textContent=latitudeOutput(latitudeState(p,d));}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(reduced.matches)return;if(Number(slider.value)>=90)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(90,Number(slider.value)+1));draw();if(Number(slider.value)>=90)stop();},65);});
 q('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});slider.addEventListener('input',()=>{stop();draw();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 function motionChanged(){if(reduced.matches)stop();play.disabled=reduced.matches;}
 reduced.addEventListener('change',motionChanged);motionChanged();
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 stop();draw();return stop;
}
