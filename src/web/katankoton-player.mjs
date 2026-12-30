import {katankotonParams,katankotonState,katankotonOutput,katankotonGraphic,katankotonGraph} from './physics/katankoton.mjs';
export function attachKatankotonPlayer(root){
 const p=katankotonParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),pad=root.querySelector('[data-katankoton-pad]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-katankoton-graphic]'),graph=root.querySelector('[data-katankoton-graph]');
 let frame=null,origin=null,start=0;
 function draw(updateGraph=false){
  const s=katankotonState(p,pad.value,Number(slider.value));
  graphic.innerHTML=katankotonGraphic(s);
  if(updateGraph)graph.innerHTML=katankotonGraph(s);
  out.textContent=katankotonOutput(s);
  slider.setAttribute('aria-valuetext',out.textContent);
 }
 function stop(){
  if(frame!==null)cancelAnimationFrame(frame);
  frame=null;origin=null;play.textContent='再生';play.setAttribute('aria-pressed','false');
 }
 function tick(now){
  if(frame===null)return;
  if(origin===null)origin=now;
  // Progress is schematic, not measured time.
  const progress=Math.min(4,start+(now-origin)/1250);
  slider.value=String(progress);draw();
  if(progress===4)stop();else frame=requestAnimationFrame(tick);
 }
 play.addEventListener('click',()=>{
  if(frame!==null){stop();return;}
  if(Number(slider.value)>=4)slider.value='0';
  start=Number(slider.value);origin=null;draw();
  play.textContent='停止';play.setAttribute('aria-pressed','true');frame=requestAnimationFrame(tick);
 });
 slider.addEventListener('input',()=>{stop();draw();});
 pad.addEventListener('change',()=>{stop();draw(true);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
