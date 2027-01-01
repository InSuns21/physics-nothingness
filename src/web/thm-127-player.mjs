import {params,state,graphic,graph,output} from './physics/thm-127.mjs';
export function attachThm127Player(root){
 const p=params(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]');let timer=null;
 function draw(){const s=state(p,Number(slider.value));root.querySelector('[data-device]').innerHTML=graphic(p,s);root.querySelector('[data-graph]').innerHTML=graph(p,s);root.querySelector('[data-state]').textContent=output(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=4)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(4,Math.round((Number(slider.value)+.01)*100)/100));draw();if(Number(slider.value)>=4)stop();},p.duration*1000/400);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});slider.addEventListener('input',()=>{stop();draw();});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
