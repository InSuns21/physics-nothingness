import {em040Params,em040State,em040Graphic,em040Graph,em040Output} from './physics/em-040.mjs';
export function attachEm040Player(root){
 const p=em040Params(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),mode=root.querySelector('[data-mode]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-em040-graphic]'),graph=root.querySelector('[data-em040-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const s=em040State(p,Number(slider.value),Number(mode.value));graphic.innerHTML=em040Graphic(p,s);graph.innerHTML=em040Graph(p,s);out.textContent=em040Output(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(x){stop();slider.value=String(Math.max(0,Math.min(p.maxX,x)));draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxX)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-1000*p.duration*Number(slider.value)/p.maxX;timer=setInterval(()=>{slider.value=String(Math.min(p.maxX,Math.round(p.maxX*(performance.now()-start)/(1000*p.duration))));draw();if(Number(slider.value)>=p.maxX)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{mode.value='1';move(0);});
 root.querySelector('[data-optimal]').addEventListener('click',()=>move(em040State(p,0,Number(mode.value)).optimal));
 slider.addEventListener('input',()=>{stop();draw();});
 mode.addEventListener('change',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
