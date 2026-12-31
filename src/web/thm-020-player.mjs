import {thm020Params,thm020State,thm020Graphic,thm020Graph,thm020Output} from './physics/thm-020.mjs';
export function attachThm020Player(root){
 const p=thm020Params(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-thm020-graphic]'),graph=root.querySelector('[data-thm020-graph]'),out=root.querySelector('[data-state]');let timer=null;
 function draw(){const s=thm020State(p,Number(slider.value));graphic.innerHTML=thm020Graphic(p,s);graph.innerHTML=thm020Graph(p,s);out.textContent=thm020Output(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(x){stop();slider.value=String(x);draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=2)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(2,Math.round((Number(slider.value)+.02)*100)/100));draw();if(Number(slider.value)>=2)stop();},p.duration*10);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));root.querySelector('[data-lock-stage]').addEventListener('click',()=>move(1));slider.addEventListener('input',()=>{stop();draw();});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
