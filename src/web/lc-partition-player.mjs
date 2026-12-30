import {lcParams,lcState,lcGraphic,lcOutput} from './physics/lc-partition.mjs';
export function attachLcPlayer(root){
 const p=lcParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-lc-graphic]');
 let timer=null;
 function draw(){const s=lcState(p,Number(slider.value));graphic.innerHTML=lcGraphic(p,s);out.textContent=lcOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(x){stop();slider.value=String(Math.max(0,Math.min(p.cycles,x)));draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.cycles)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-1000*p.duration*Number(slider.value)/p.cycles;timer=setInterval(()=>{slider.value=String(Math.min(p.cycles,p.cycles*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=p.cycles)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 root.querySelector('[data-lc-connect]').addEventListener('click',()=>{const x=Number(slider.value),n=Math.floor(x),target=n+1/3;move(x<target?target:n+1+1/3);});
 root.querySelector('[data-lc-detach]').addEventListener('click',()=>move(Math.floor(Number(slider.value))+1));
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
