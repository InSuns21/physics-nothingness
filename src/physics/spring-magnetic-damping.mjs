export function dampingParams(p){
  if(!['m','k','A','a','B','l','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.a>=p.A)throw new RangeError('damping parameters');
  const w0=Math.sqrt(p.k/p.m),log=Math.log(p.A/p.a),gamma=w0*log/Math.hypot(2*Math.PI,log),w=Math.sqrt(w0*w0-gamma*gamma),T=2*Math.PI/w,c=2*p.m*gamma,R=(p.B*p.l)**2/c;
  return {...p,w0,gamma,w,T,c,R};
}
export function dampingState(p,s){
  if(!Number.isFinite(s)||s<0||s>1)throw new RangeError('cycle fraction');
  const t=s*p.T,phase=2*Math.PI*s,e=Math.exp(-p.gamma*t),x=p.A*e*(Math.cos(phase)+p.gamma/p.w*Math.sin(phase)),v=-p.A*p.w0*p.w0/p.w*e*Math.sin(phase),I=p.B*p.l*v/p.R,F=-p.c*v,K=p.m*v*v/2,U=p.k*x*x/2,H=p.k*p.A*p.A/2-K-U;
  return {s,t,x,v,I,F,K,U,H,P:p.R*I*I};
}
const f=x=>(Math.abs(x)<0.00005?0:x).toFixed(4);
export function dampingOutput(s){return '時刻 = '+f(s.t)+' s / 変位 = '+f(s.x)+' m / 速度 = '+f(s.v)+' m/s / 電流 = '+f(s.I)+' A / 磁気力 = '+f(s.F)+' N / 発熱 = '+f(s.H)+' J';}
export function dampingGraphic(p,s){
  const X=x=>220+100*x/p.A,bar=X(s.x),maxE=p.k*p.A*p.A/2;
  const points=Array.from({length:101},(_,i)=>{let a=dampingState(p,i/100);return (42+280*i/100).toFixed(2)+','+(184-52*a.x/p.A).toFixed(2)}).join(' ');
  const spring=Array.from({length:13},(_,i)=>[104+(bar-104)*i/12,72+(i===0||i===12?0:(i%2?6:-6))].join(',')).join(' ');
  const arrow=Math.abs(s.I)<1e-7?'':s.I>0?'<path d="M'+(bar+13)+' 91V52l-4 7m4 -7l4 7" stroke="#a34b20" fill="none" stroke-width="2"/>':'<path d="M'+(bar+13)+' 52V91l-4 -7m4 7l4 -7" stroke="#a34b20" fill="none" stroke-width="2"/>';
  const bars=[['運動',s.K,'#236b99'],['弾性',s.U,'#649b72'],['発熱',Math.max(0,s.H),'#a64b21']];let left=42;
  let rectangles=bars.map(([_,v,color])=>{let width=280*v/maxE,part='<rect x="'+left+'" y="258" width="'+width+'" height="16" fill="'+color+'"/>';left+=width;return part;}).join('');
  return '<svg viewBox="0 0 360 310" role="img" aria-label="導体棒の動き、変位グラフ、エネルギー配分"><g font-size="13" fill="#263746"><text x="16" y="17">上面図（磁場は奥向き、橙：電流）</text><path d="M50 38H334M50 106H334M50 38V56M50 88V106" stroke="#415362" stroke-width="2" fill="none"/><rect x="44" y="56" width="12" height="32" fill="#f3d7bb" stroke="#415362"/><text x="22" y="77" class="svg-math-label">R</text><path d="M104 61V83" stroke="#415362" stroke-width="4"/><polyline points="'+spring+'" stroke="#415362" stroke-width="2" fill="none"/><path d="M220 30V114" stroke="#8495a1" stroke-dasharray="4 4"/><path d="M'+bar+' 38V106" stroke="#236b99" stroke-width="6"/>'+arrow+'<text x="220" y="126" text-anchor="middle" class="svg-math-label">O</text><path d="M42 132V236H322M42 184H322" stroke="#8295a3" fill="none"/><text x="12" y="139" class="svg-math-label"><tspan font-style="normal">+</tspan>A</text><text x="20" y="188" class="svg-math-upright">0</text><text x="12" y="236" class="svg-math-label"><tspan font-style="normal">−</tspan>A</text><text x="42" y="250" class="svg-math-upright">0</text><text x="322" y="250" text-anchor="end">一往復</text><polyline points="'+points+'" stroke="#236b99" stroke-width="2" fill="none"/><circle cx="'+(42+280*s.s)+'" cy="'+(184-52*s.x/p.A)+'" r="4" fill="#a64b21"/>'+rectangles+'<text x="42" y="294" fill="#236b99">運動</text><text x="135" y="294" fill="#447b53">弾性</text><text x="230" y="294" fill="#a64b21">発熱</text></g></svg>';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function springDampingAnimation(a){const p=dampingParams(a.params),s=dampingState(p,0);return '<section class="animation" data-animation-kind="spring-magnetic-damping" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="磁気制動による振動"><h4>一往復の運動と発熱</h4><figure><div data-damping-graphic>'+dampingGraphic(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">一往復の進行度 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(dampingOutput(s))+'</output><p>'+esc(a.learningGoal)+'</p></section>';}
