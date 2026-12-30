import {differentialParams,differentialState,differentialOutput,differentialMotion,differentialGraph} from './physics/em-037.mjs';
export function attachDifferentialPlayer(root){
 const p=differentialParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),mode=root.querySelector('[data-mode]'),dir=root.querySelector('[data-dir]'),play=root.querySelector('[data-play]');
 let timer=null;
 function draw(){
  const s=differentialState(p,Number(slider.value),mode.value,Number(dir.value));
  slider.setAttribute('aria-valuetext',s.X.toFixed(3)+' m');
  root.querySelector('[data-motion]').innerHTML=differentialMotion(p,s);root.querySelector('[data-graph]').innerHTML=differentialGraph(p,s);
  root.querySelector('[data-state]').textContent=differentialOutput(s);play.disabled=s.dir===0;
 }
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 slider.addEventListener('input',()=>{stop();draw();});for(const e of [mode,dir])e.addEventListener('change',()=>{stop();draw();});
 play.addEventListener('click',()=>{
  if(timer!==null){stop();return;}const d=Number(dir.value);if(!d)return;
  if(Number(slider.value)*d>=p.xMax)slider.value=String(-d*p.xMax);
  const initial=Number(slider.value),start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');
  timer=setInterval(()=>{const pos=initial+d*2*p.xMax*(performance.now()-start)/(p.duration*1000);slider.value=String(Math.min(p.xMax,Math.max(-p.xMax,Math.round(pos*200)/200)));draw();if(Number(slider.value)*d>=p.xMax)stop();},45);
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw();return stop;
}
