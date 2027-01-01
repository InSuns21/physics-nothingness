import {swingParams,swingState,swingGraphic,swingGraph,swingOutput} from './physics/em-267.mjs';
export function attachSwingPlayer(root){
 const p=swingParams(JSON.parse(root.dataset.animation)),mode=root.querySelector('[data-mode]'),res=root.querySelector('[data-resistance]'),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),swing=root.querySelector('[data-swing]'),graph=root.querySelector('[data-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){
  const t=Number(slider.value),m=mode.value,r=Number(res.value),s=swingState(p,m,r,t);
  swing.innerHTML=swingGraphic(s);graph.innerHTML=swingGraph(p,m,r,t);out.textContent=swingOutput(s);
 }
 function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 mode.addEventListener('change',reset);res.addEventListener('change',reset);slider.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',reset);
 btn.addEventListener('click',()=>{
  if(timer!==null){stop();return;}
  if(Number(slider.value)>=p.duration)slider.value='0';
  btn.textContent='停止';btn.setAttribute('aria-pressed','true');
  const start=performance.now()-Number(slider.value)*1000;
  timer=setInterval(()=>{slider.value=String(Math.min(p.duration,(performance.now()-start)/1000));draw();if(Number(slider.value)>=p.duration)stop();},50);
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw();return stop;
}
