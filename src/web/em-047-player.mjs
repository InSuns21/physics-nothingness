import {em047Params,em047State,em047Graphic,em047Graph,em047Output} from './physics/em-047.mjs';
export function attachEm047Player(root){
 const p=em047Params(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-em047-graphic]'),graph=root.querySelector('[data-em047-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const s=em047State(p,Number(slider.value));graphic.innerHTML=em047Graphic(p,s);graph.innerHTML=em047Graph(p,s);out.textContent=em047Output(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 slider.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(+slider.value>=p.maxX)slider.value='0';draw();const start=performance.now(),initial=+slider.value;play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const x=Math.min(p.maxX,initial+(performance.now()-start)*p.v/1000);slider.value=String(x);draw();if(x>=p.maxX)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
