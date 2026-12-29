// P in W; forces in N. Angle measured from the inward normal.
export function pressureParams(p){
  if(![p.power,p.c].every(Number.isFinite)||p.power<=0||p.c<=0)throw new RangeError('radiation pressure params');
  return p;
}
export function pressureState(p,R,cos,sin){
  pressureParams(p);
  if(![R,cos,sin].every(Number.isFinite)||R<0||R>1||cos<0||sin<0||Math.abs(cos*cos+sin*sin-1)>1e-10)throw new RangeError('radiation pressure state');
  const incoming=p.power/p.c;
  return {normal:(1+R)*incoming*cos,tangent:(1-R)*incoming*sin,absorbed:(1-R)*p.power,reflected:R*p.power};
}
export function pressureOutput(p,R,cos,sin){
  const s=pressureState(p,R,cos,sin);
  return '反射率 '+R.toFixed(2)+' / 法線力 '+(s.normal*1e9).toFixed(2)+' nN / 接線力 '+(s.tangent*1e9).toFixed(2)+' nN';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function arrow(x,y,dx,dy,color){
  const l=Math.hypot(dx,dy);if(l<1e-9)return '';
  const a=dx/l,b=dy/l,X=x+dx,Y=y+dy;
  return '<path d="M'+x+' '+y+'L'+X+' '+Y+'l'+(-7*a+4*b)+' '+(-7*b-4*a)+'M'+X+' '+Y+'l'+(-7*a-4*b)+' '+(-7*b+4*a)+'" stroke="'+color+'" stroke-width="2.5" fill="none"/>';
}
export function pressureGraphic(p,R,cos,sin){
  const s=pressureState(p,R,cos,sin),L=90,scale=80/(2*p.power/p.c);
  return '<svg viewBox="0 0 420 260" role="img" aria-label="板に入る光と反射光、板の受ける法線力と接線力。反射率によって力の成分が変わる。"><rect x="202" y="30" width="12" height="185" fill="#d6e6ef" stroke="#435462"/><path d="M214 215H240V235H185V215H202M166 235H252" fill="none" stroke="#435462" stroke-width="2"/><path d="M85 128H315M202 35V215" stroke="#64748b" stroke-dasharray="4 4"/><text x="319" y="132">法線</text><text x="218" y="23">板</text><text x="22" y="25">入射光</text><text x="22" y="224">反射光</text>'+arrow(202-L*cos,128-L*sin,L*cos,L*sin,'#195f99')+arrow(202,128,-L*cos*R,L*sin*R,'#195f99')+arrow(202,128,s.normal*scale,0,'#9b4d19')+arrow(202,128,0,s.tangent*scale,'#9b4d19')+'<text x="302" y="112" fill="#9b4d19">Fₙ</text><text x="222" y="179" fill="#9b4d19">Fₜ</text><text x="310" y="250" text-anchor="end">青：光の運動量流　橙：力（別尺度）</text></svg>';
}
export function pressureAnimation(a){
  const p=pressureParams(a.params);
  return '<section class="animation" data-animation-kind="radiation-pressure" data-animation="'+esc(JSON.stringify(p))+'" aria-label="放射圧の解説アニメーション"><h4>反射率と力の成分</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-pressure-graphic>'+pressureGraphic(p,0,.8,.6)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">反射率 <input data-time type="range" min="0" max="1" step="0.01" value="0"></label><label>入射方向 <select data-angle><option value="oblique">cosθ = 0.8</option><option value="steep">cosθ = 0.6</option><option value="normal">垂直入射</option></select></label></div><output data-state aria-live="off">'+pressureOutput(p,0,.8,.6)+'</output></section>';
}
