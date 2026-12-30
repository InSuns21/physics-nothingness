import {bounceParams,bounceGraphic,bounceOutput} from './physics/bounce-timing.mjs';
export function attachBouncePlayer(root){
 const p=bounceParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-bounce-graphic]');
 let timer=null;
 function draw(){const t=Number(slider.value);graphic.innerHTML=bounceGraphic(p,t);out.textContent=bounceOutput(p,t);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(t){stop();slider.value=String(Math.min(p.end,t));draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.end-0.005)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-1000*p.duration*Number(slider.value)/p.end;timer=setInterval(()=>{const u=Math.min(p.end,p.end*(performance.now()-start)/(1000*p.duration));slider.value=String(u);draw();if(u>=p.end)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 root.querySelector('[data-bounce-first]').addEventListener('click',()=>move(p.t1));
 root.querySelector('[data-bounce-limit]').addEventListener('click',()=>move(p.limitA));
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
