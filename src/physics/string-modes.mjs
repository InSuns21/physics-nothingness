const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function modeParams(p){
  if(!Number.isFinite(p.L)||p.L<=0||!Number.isFinite(p.v)||p.v<=0)throw Error('string mode params');
  return {L:p.L,v:p.v};
}
export function modeState(p,boundary,n,phase){
  if(!['fixed','free'].includes(boundary)||!Number.isInteger(n)||n<1||n>3||!Number.isFinite(phase)||phase<0||phase>1)throw Error('string mode state');
  const h=boundary==='fixed'?2*n:2*n-1,k=h*Math.PI/(2*p.L),lambda=2*Math.PI/k,f=p.v/lambda;
  const y=x=>Math.sin(k*x)*Math.cos(2*Math.PI*phase),velocity=x=>-2*Math.PI*f*Math.sin(k*x)*Math.sin(2*Math.PI*phase);
  const nodes=Array.from({length:boundary==='fixed'?n+1:n},(_,i)=>i*lambda/2);
  const antinodes=Array.from({length:n},(_,i)=>(2*i+1)*lambda/4);
  return {L:p.L,boundary,n,phase,k,lambda,f,y,velocity,nodes,antinodes};
}
export function modeGraphic(s){
  const X=x=>40+320*x/s.L,Y=x=>82-42*s.y(x);
  const path=Array.from({length:161},(_,i)=>{const x=s.L*i/160;return (i?'L':'M')+X(x).toFixed(2)+' '+Y(x).toFixed(2);}).join(' ');
  const dots=Array.from({length:17},(_,i)=>{const x=s.L*i/16;return '<circle cx="'+X(x)+'" cy="'+Y(x)+'" r="2" fill="#195f99"/>';}).join('');
  const nodes=s.nodes.map(x=>'<circle data-mode-node cx="'+X(x)+'" cy="82" r="4" fill="#195f99"/>').join('');
  const right=s.boundary==='fixed'?'<rect x="360" y="28" width="12" height="108" fill="#d9e0e4" stroke="#52616b"/>':'<path d="M360 22V142" stroke="#52616b" stroke-width="3"/><circle data-mode-ring cx="360" cy="'+Y(s.L)+'" r="6" fill="white" stroke="#195f99" stroke-width="2"/>';
  return '<svg viewBox="0 0 400 170" role="img" aria-label="弦の定常波。左固定端と右端の条件、節、各点の変位"><path d="M40 82H360" stroke="#a7b4bc" stroke-dasharray="4 3"/><rect x="28" y="28" width="12" height="108" fill="#d9e0e4" stroke="#52616b"/><path d="'+path+'" stroke="#195f99" stroke-width="2.5" fill="none"/>'+dots+nodes+right+'<g font-size="13" fill="#344652"><text x="40" y="18" text-anchor="middle">固定</text><text x="360" y="18" text-anchor="middle">'+(s.boundary==='fixed'?'固定':'自由')+'</text><text x="40" y="158" text-anchor="middle">0</text><text x="360" y="158" text-anchor="middle">'+s.L.toFixed(2)+' m</text><text x="200" y="158" text-anchor="middle">位置 x</text></g></svg>';
}
const clean=x=>Math.abs(x)<1e-10?0:x;
export function modeOutput(s){return 'f = '+s.f.toFixed(1)+' Hz、λ = '+s.lambda.toFixed(3)+' m、t/T = '+s.phase.toFixed(3)+'、最初の腹 y/a = '+clean(s.y(s.antinodes[0])).toFixed(3)+'、節 '+s.nodes.length+' 点';}
export function modeAnimation(a){
  const p=modeParams(a.params),s=modeState(p,'free',2,0);
  return '<section class="animation" data-animation-kind="string-modes" data-animation="'+esc(JSON.stringify(p))+'" aria-label="弦の定常波"><p>'+esc(a.learningGoal)+'</p><div data-mode-graphic>'+modeGraphic(s)+'</div><div class="controls"><label>右端 <select data-string-boundary><option value="free">自由</option><option value="fixed">固定</option></select></label><label>次数 <select data-string-mode><option value="1">1</option><option value="2" selected>2</option><option value="3">3</option></select></label><label class="slider-label">周期内時刻 t/T <input data-time type="range" min="0" max="1" step="0.005" value="0"></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button></div><output data-state aria-live="off">'+esc(modeOutput(s))+'</output><p class="caption">'+esc(a.caption)+'</p></section>';
}
