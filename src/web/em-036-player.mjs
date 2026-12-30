import {em036Params,em036State,em036Graphic,em036Graph,em036Output} from './physics/em-036.mjs';
export function attachEm036Player(root){
 const p=em036Params(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-em036-graphic]'),graph=root.querySelector('[data-em036-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const s=em036State(p,Number(slider.value));graphic.innerHTML=em036Graphic(p,s);graph.innerHTML=em036Graph(p,s);out.textContent=em036Output(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(x){stop();slider.value=String(Math.max(0,Math.min(2*p.cycles,x)));draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=2*p.cycles)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-1000*p.duration*Number(slider.value)/(2*p.cycles);timer=setInterval(()=>{slider.value=String(Math.min(2*p.cycles,2*p.cycles*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=2*p.cycles)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 root.querySelector('[data-next]').addEventListener('click',()=>move(Math.floor(Number(slider.value))+1));
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
