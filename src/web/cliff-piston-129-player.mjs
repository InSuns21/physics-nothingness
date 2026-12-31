import {pistonParams,pistonGraphic,pistonOutput} from './physics/cliff-piston-129.mjs';
export function attachCliffPiston129(root){
 const p=pistonParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-piston-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const t=Number(slider.value)*p.end;graphic.innerHTML=pistonGraphic(p,t);out.textContent=pistonOutput(p,t);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(s){stop();slider.value=String(s);draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-7000*Number(slider.value);timer=setInterval(()=>{let s=Math.min(1,(performance.now()-start)/7000);slider.value=String(s);draw();if(s>=1)stop();},40);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 root.querySelector('[data-impact]').addEventListener('click',()=>move(p.flight/p.end));
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
