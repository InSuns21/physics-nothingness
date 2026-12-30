export function photonArrivalState(p,x,t){
  if(![p.L,p.c,x,t].every(Number.isFinite)||p.L<=0||p.c<=0||Math.abs(x)>p.L/2||t<0)throw Error('photon arrival parameters');
  const left=(p.L/2+x)/p.c,right=(p.L/2-x)/p.c;
  return {x,t,left,right,delta:2*x/p.c,leftPos:Math.max(-p.L/2,x-p.c*t),rightPos:Math.min(p.L/2,x+p.c*t),leftArrived:t+1e-9>=left,rightArrived:t+1e-9>=right};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const fmt=n=>(Math.abs(n)<1e-9?0:n).toFixed(2);
export function photonArrivalGraphic(p,s){
  const X=x=>180+280*x/p.L;
  return '<svg viewBox="0 0 360 155" role="img" aria-label="左右に進む光子と検出器の到着状態"><path d="M40 69H320" stroke="#64748b" stroke-width="1.5"/><rect x="27" y="42" width="13" height="54" fill="'+(s.leftArrived?'#26775e':'#cbd5e1')+'" stroke="#334155"/><rect x="320" y="42" width="13" height="54" fill="'+(s.rightArrived?'#26775e':'#cbd5e1')+'" stroke="#334155"/><g text-anchor="middle"><text x="34" y="30">A</text><text x="326" y="30">B</text><text x="180" y="109">O</text><text x="34" y="126">'+(s.leftArrived?'到着':'未到着')+'</text><text x="326" y="126">'+(s.rightArrived?'到着':'未到着')+'</text></g><path d="M180 95v-8M'+X(s.x)+' 42V96" stroke="#64748b" stroke-dasharray="3 3"/><circle cx="'+X(s.x)+'" cy="69" r="4" fill="#b45309"/><circle cx="'+X(s.leftPos)+'" cy="63" r="5" fill="#24678b" stroke="white"/><circle cx="'+X(s.rightPos)+'" cy="75" r="5" fill="#8f5f24" stroke="white"/><text x="180" y="148" text-anchor="middle">青：Aへ　茶：Bへ</text></svg>';
}
export function photonArrivalOutput(s){
  return 'x = '+fmt(s.x)+' m、t − t₀ = '+fmt(s.t)+' ns、Aへの飛行時間 = '+fmt(s.left)+' ns、Bへの飛行時間 = '+fmt(s.right)+' ns、時刻差 A − B = '+fmt(s.delta)+' ns';
}
export function photonArrivalAnimation(a){
  const p=a.params,s=photonArrivalState(p,p.x,0);
  return '<section class="animation" data-animation-kind="photon-arrival" data-animation="'+esc(JSON.stringify(p))+'"><p>'+esc(a.learningGoal)+'</p><figure data-photon-graphic>'+photonArrivalGraphic(p,s)+'</figure><div class="controls"><label class="slider-label">消滅位置（m） <input data-position type="range" min="'+(-p.L/2)+'" max="'+(p.L/2)+'" step="0.01" value="'+p.x+'"></label></div><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button></div><div class="controls"><label class="slider-label">経過時刻（ns） <input data-time type="range" min="0" max="'+(p.L/p.c).toFixed(2)+'" step="0.05" value="0"></label></div><output data-state aria-live="off">'+esc(photonArrivalOutput(s))+'</output><p class="caption">'+esc(a.caption)+'</p></section>';
}
