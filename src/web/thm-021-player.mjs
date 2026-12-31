import {thm021Params,thm021State,thm021Graphic,thm021Graph,thm021Output} from './physics/thm-021.mjs';
export function attachThm021Player(root){
 const p=thm021Params(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-thm021-graphic]'),graph=root.querySelector('[data-thm021-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const s=thm021State(p,Number(slider.value));graphic.innerHTML=thm021Graphic(p,s);graph.innerHTML=thm021Graph(p,s);out.textContent=thm021Output(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 slider.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(+slider.value>=4)slider.value='0';draw();const start=performance.now(),initial=+slider.value;play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const t=Math.min(4,initial+(performance.now()-start)*4/(1000*p.duration));slider.value=String(t);draw();if(t>=4)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
