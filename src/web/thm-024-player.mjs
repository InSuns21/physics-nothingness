import {thm024Params,thm024State,thm024Graphic,thm024Graph,thm024Output} from './physics/thm-024.mjs';
export function attachThm024Player(root){
 const p=thm024Params(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-thm024-graphic]'),graph=root.querySelector('[data-thm024-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const s=thm024State(p,Number(slider.value));graphic.innerHTML=thm024Graphic(p,s);graph.innerHTML=thm024Graph(p,s);out.textContent=thm024Output(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 slider.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(+slider.value>=100)slider.value='0';draw();const start=performance.now(),initial=+slider.value;play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const x=Math.min(100,initial+(performance.now()-start)*100/(1000*p.duration));slider.value=String(x);draw();if(x>=100)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
