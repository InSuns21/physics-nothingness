import {iceParams,iceState,iceGraphic,iceOutput} from './physics/ice-calorimetry.mjs';
export function attachIcePlayer(root){
 const p=iceParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-ice-graphic]'),max=p.maxMass*1000;
 let timer=null;
 function draw(){const s=iceState(p,Math.min(p.maxMass,Number(slider.value)/1000));graphic.innerHTML=iceGraphic(p,s);out.textContent=iceOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(g){stop();slider.value=String(g);draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=max)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-1000*p.duration*Number(slider.value)/max;timer=setInterval(()=>{slider.value=String(Math.min(max,max*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=max)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 root.querySelector('[data-ice-limit]').addEventListener('click',()=>move(p.limit*1000));
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
