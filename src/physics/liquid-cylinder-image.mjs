// Radius R is expressed in cm; x and ray coordinates are normalized by R.
export function cylinderImageParams(p){
  if(!['n','R','x','minAngle','maxAngle'].every(k=>Number.isFinite(p[k]))||!(p.n>1&&p.n<2&&p.R>0&&p.x>-1&&p.x<0&&p.minAngle>0&&p.maxAngle<=60&&p.maxAngle>p.minAngle&&p.n*Math.abs(p.x)<1))throw new RangeError('cylinder image parameters');
  return p;
}
export function cylinderImageState(p,deg){
  cylinderImageParams(p);
  if(!Number.isFinite(deg)||deg<0||deg>p.maxAngle)throw new RangeError('ray angle');
  const t=deg*Math.PI/180,px=Math.cos(t),py=Math.sin(t),u=Math.atan2(py,px-p.x),i=t-u,r=Math.asin(p.n*Math.sin(i)),v=t-r;
  const para=p.n*p.x/(1+(p.n-1)*p.x),image=deg===0?para:px-py/Math.tan(v);
  return {px,py,u,i,r,v,para,image,error:(image-para)*p.R};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function cylinderImageGraphic(p,deg){
  const s=cylinderImageState(p,deg),cx=192,cy=120,scale=75,X=x=>cx+scale*x,Y=y=>cy-scale*y;
  const slope=Math.tan(s.v),x2=Math.min(2.3,s.px+(1.22-s.py)/slope),y2=s.py+(x2-s.px)*slope;
  const line=(a,b,c,d)=>'M'+X(a)+' '+Y(b)+'L'+X(c)+' '+Y(d);
  return '<svg viewBox="0 0 440 240" role="img" aria-label="円筒の円形断面、点光源、対称な二本の出射光、虚像の逆延長"><circle cx="'+cx+'" cy="'+cy+'" r="'+scale+'" fill="#e2f0f8" stroke="#435462" stroke-width="2"/><path d="M30 120H420" stroke="#89949e" stroke-dasharray="4 4"/><path d="M'+X(s.para)+' 35V205" stroke="#89949e" stroke-dasharray="3 4"/><g stroke="#1965a3" stroke-width="2" fill="none"><path d="'+line(p.x,0,s.px,s.py)+line(s.px,s.py,x2,y2)+line(p.x,0,s.px,-s.py)+line(s.px,-s.py,x2,-y2)+'"/></g><g stroke="#b04437" stroke-width="2" stroke-dasharray="5 4" fill="none"><path d="'+line(s.image,0,s.px,s.py)+line(s.image,0,s.px,-s.py)+'"/></g><circle cx="'+X(p.x)+'" cy="'+cy+'" r="4" fill="#1965a3"/><circle data-image-point cx="'+X(s.image)+'" cy="'+cy+'" r="4" fill="#b04437"/><g fill="#344652" font-size="13"><text x="'+X(p.x)+'" y="137" text-anchor="middle">光源</text><text x="'+X(s.image)+'" y="23" text-anchor="middle">逆延長の交点</text><text x="'+X(s.para)+'" y="222" text-anchor="middle">近軸像</text><text x="303" y="119">空気</text></g></svg>';
}
export function cylinderImageOutput(p,deg){
 const s=cylinderImageState(p,deg);
 return deg+'° ／ 近軸像 '+(p.R*s.para).toFixed(2)+' cm ／ 交点 '+(p.R*s.image).toFixed(2)+' cm ／ ずれ '+Math.abs(s.error).toFixed(3)+' cm';
}
export function cylinderImageAnimation(a){
 const p=cylinderImageParams(a.params),deg=p.minAngle;
 return '<section class="animation" data-animation-kind="liquid-cylinder-image" data-animation="'+esc(JSON.stringify(p))+'"><h4>観測光線の角度を変える</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-cylinder-graphic>'+cylinderImageGraphic(p,deg)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">法線の角度 (°) <input data-time type="range" min="'+p.minAngle+'" max="'+p.maxAngle+'" step="1" value="'+deg+'"></label></div><output data-state aria-live="off">'+esc(cylinderImageOutput(p,deg))+'</output><p>'+esc(a.caption)+'</p></section>';
}
