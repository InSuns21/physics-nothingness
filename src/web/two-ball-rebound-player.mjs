import {twoBallParams,twoBallGraphic,twoBallOutput} from './physics/two-ball-rebound.mjs';
export function attachTwoBallPlayer(root){
 const p=twoBallParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-two-ball-graphic]');
 let timer=null;
 function draw(){const s=Number(slider.value);graphic.innerHTML=twoBallGraphic(p,s);out.textContent=twoBallOutput(p,s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(s){stop();slider.value=String(Math.min(p.end,s));draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.end-.001)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-1000*p.duration*Number(slider.value)/p.end;timer=setInterval(()=>{const s=Math.min(p.end,p.end*(performance.now()-start)/(1000*p.duration));slider.value=String(s);draw();if(s>=p.end)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 root.querySelector('[data-two-floor]').addEventListener('click',()=>move(p.pre));
 root.querySelector('[data-two-impact]').addEventListener('click',()=>move(p.pre+p.hold));
 root.querySelector('[data-two-apex]').addEventListener('click',()=>move(p.end));
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
