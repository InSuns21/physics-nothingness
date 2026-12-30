import {coupledParams,coupledState,coupledMotion,coupledGraph,coupledOutput} from './physics/em-035.mjs';
export function attachCoupledPlayer(root) {
  const p=coupledParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),mode=root.querySelector('[data-mode]'),out=root.querySelector('[data-state]');
  let timer=null;
  function draw(){
    const s=coupledState(p,Number(slider.value),mode.value);
    slider.setAttribute('aria-valuetext',(s.t*1000).toFixed(3)+' ms');
    root.querySelector('[data-motion]').innerHTML=coupledMotion(p,s);
    root.querySelector('[data-charge-graph]').innerHTML=coupledGraph(p,s,'q');
    root.querySelector('[data-current-graph]').innerHTML=coupledGraph(p,s,'i');
    out.textContent=coupledOutput(s);
  }
  function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
  root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
  slider.addEventListener('input',()=>{stop();draw();});
  mode.addEventListener('change',()=>{stop();slider.value='0';draw();});
  play.addEventListener('click',()=>{
    if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';
    const start=performance.now(),initial=Number(slider.value);
    play.textContent='停止';play.setAttribute('aria-pressed','true');
    timer=setInterval(()=>{slider.value=String(Math.min(1,Math.round(200*(initial+(performance.now()-start)/(p.duration*1000)))/200));draw();if(Number(slider.value)>=1)stop();},45);
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
  draw();return stop;
}
