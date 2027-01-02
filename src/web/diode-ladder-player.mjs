import {ladderParams,ladderState,ladderMotion,ladderOutput} from './physics/diode-ladder.mjs';
export function attachDiodeLadderPlayer(root){
 const p=ladderParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),max=2*p.cycles-1;let timer=null;
 function draw(){const s=ladderState(p,Number(slider.value));slider.setAttribute('aria-valuetext','第 '+(s.n+1)+' 回 '+(s.high?'高い方':'低い方'));root.querySelector('[data-motion]').innerHTML=ladderMotion(p,s);root.querySelector('[data-state]').textContent=ladderOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 slider.addEventListener('input',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=max){slider.value='0';draw();}play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(max,Number(slider.value)+1));draw();if(Number(slider.value)>=max)stop();},1000*p.playSeconds/max);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
