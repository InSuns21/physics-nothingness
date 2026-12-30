import {staircaseParams,staircaseGraphic,staircaseOutput} from './physics/staircase-projectile.mjs';
export function attachStaircasePlayer(root){
 const p=staircaseParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),speed=root.querySelector('[data-stair-speed]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-stair-graphic]');
 let timer=null;
 function draw(){const s=Number(slider.value),u=Number(speed.value);graphic.innerHTML=staircaseGraphic(p,u,s);out.textContent=staircaseOutput(p,u,s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(s){stop();slider.value=String(s);draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-1000*p.duration*Number(slider.value);timer=setInterval(()=>{const s=Math.min(1,(performance.now()-start)/(1000*p.duration));slider.value=String(s);draw();if(s>=1)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 root.querySelector('[data-stair-hit]').addEventListener('click',()=>move(1));
 speed.addEventListener('change',()=>move(0));slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
