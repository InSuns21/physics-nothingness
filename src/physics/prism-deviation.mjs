const deg=Math.PI/180;
const sin=x=>Math.sin(x*deg),cos=x=>Math.cos(x*deg),asind=x=>Math.asin(Math.max(-1,Math.min(1,x)))/deg;
const fmt=x=>x.toFixed(3),xy=p=>p.map(fmt).join(' '),pt=(p,len,a)=>[p[0]+len*cos(a),p[1]+len*sin(a)];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function prismState(n,r){
  if(!Number.isFinite(n)||!(n>1&&n<2)||!Number.isFinite(r)||r<0||r>60)throw new RangeError('prism state');
  const s=60-r,a=n*sin(r),b=n*sin(s);
  if(a>1+1e-10||b>1+1e-10)throw new RangeError('no transmitted ray');
  const i=asind(a),e=asind(b);
  return {r,s,i,e,delta:i+e-60,grazing:Math.abs(a-1)<1e-10||Math.abs(b-1)<1e-10};
}
export function prismParams(p){
  if(!p||!Number.isFinite(p.n)||!(p.n>1.3&&p.n<1.5)||!Number.isInteger(p.start))throw new RangeError('prism params');
  const critical=asind(1/p.n),lo=60-critical,hi=critical,min=Math.floor(lo)+1,max=Math.ceil(hi)-1;
  if(p.start<min||p.start>max)throw new RangeError('prism slider');
  return {...p,lo,hi,min,max};
}
export function prismGeometry(n,r){
  const v=prismState(n,r),A=[230,24],B=pt(A,200,120),C=pt(A,200,60),P=pt(A,100,120),inside=30-r;
  const length=(P[1]-A[1]-Math.sqrt(3)*(P[0]-A[0]))/(Math.sqrt(3)*cos(inside)-sin(inside));
  const Q=pt(P,length,inside),incoming=30-v.i,outgoing=v.e-30;
  return {...v,A,B,C,P,Q,inside,incoming,outgoing,start:pt(P,100,incoming+180),end:pt(Q,100,outgoing)};
}
export function prismGraphic(n,r){
  const g=prismGeometry(n,r),{A,B,C,P,Q,start,end,inside,incoming,outgoing}=g;
  const normal=(p,a)=>'M'+xy(pt(p,52,a+180))+' L'+xy(pt(p,52,a));
  return '<svg viewBox="0 0 460 252" role="img" aria-label="正三角形断面のプリズム。左面Pと右面Qで屈折し、法線と入射角・屈折角・出射角を示す。"><path d="M'+xy(A)+' L'+xy(B)+' L'+xy(C)+' Z" fill="#e5f0f8" stroke="#435462" stroke-width="1.5"/><path d="'+normal(P,30)+' '+normal(Q,-30)+'" stroke="#647382" stroke-dasharray="4 4" fill="none"/><path data-prism-ray d="M'+xy(start)+' L'+xy(P)+' L'+xy(Q)+' L'+xy(end)+'" stroke="#195f99" stroke-width="2.3" fill="none"/>'+arrow(start,P)+arrow(P,Q)+arrow(Q,end)+angleArc(A,60,120,24,'A')+angleArc(P,incoming+180,210,25,'i')+angleArc(P,inside,30,25,'r')+angleArc(Q,150,inside+180,25,'s')+angleArc(Q,-30,outgoing,25,'e')+'<circle cx="'+fmt(P[0])+'" cy="'+fmt(P[1])+'" r="2.7" fill="#195f99"/><circle cx="'+fmt(Q[0])+'" cy="'+fmt(Q[1])+'" r="2.7" fill="#195f99"/><g class="label"><text x="230" y="18" text-anchor="middle">V</text><text x="'+fmt(P[0]-5)+'" y="'+fmt(P[1]-18)+'" text-anchor="end">P</text><text x="'+fmt(Q[0]+4)+'" y="'+fmt(Q[1]-17)+'">Q</text><text x="28" y="28">空気</text><text x="230" y="183" text-anchor="middle">プリズム</text><text x="28" y="238">破線：法線</text><text x="432" y="238" text-anchor="end">実線：光路</text></g></svg>';
}
export function prismGraph(p,r){
  const {n,lo,hi}=prismParams(p),X=i=>48+(i-10)*4.55,Y=d=>171-(d-20)*3.2;
  const g=prismState(n,r),samples=Array.from({length:161},(_,k)=>prismState(n,lo+(hi-lo)*k/160));
  const path=samples.map((v,k)=>(k?'L':'M')+fmt(X(v.i))+' '+fmt(Y(v.delta))).join(' ');
  const ticksX=Array.from({length:9},(_,k)=>10+10*k).map(v=>'<path d="M'+fmt(X(v))+' 171v5" stroke="#435462"/><text x="'+fmt(X(v))+'" y="190" text-anchor="middle">'+v+'</text>').join('');
  const ticksY=[20,30,40,50,60].map(v=>'<path d="M43 '+fmt(Y(v))+'h5 M48 '+fmt(Y(v))+'H412" stroke="#b6c0c9" stroke-width=".8"/><text x="39" y="'+fmt(Y(v)+4)+'" text-anchor="end">'+v+'</text>').join('');
  const limits=[samples[0],samples.at(-1)].map(v=>'<circle cx="'+fmt(X(v.i))+'" cy="'+fmt(Y(v.delta))+'" r="3.4" fill="white" stroke="#195f99" stroke-width="1.5"/>').join('');
  return '<svg viewBox="0 0 460 215" role="img" aria-label="入射角と偏角のグラフ。入射角45度付近で最小となり、両端は透過域の限界。"><text x="12" y="22">δ (°)</text><path d="M48 35V171H426" fill="none" stroke="#435462"/>'+ticksX+ticksY+'<path data-prism-curve d="'+path+'" stroke="#195f99" stroke-width="2" fill="none"/>'+limits+'<circle data-prism-point cx="'+fmt(X(g.i))+'" cy="'+fmt(Y(g.delta))+'" r="4.5" fill="#b34b2c"/><text x="434" y="205" text-anchor="end">i (°)</text></svg>';
}
export function prismOutput(p,r){
  const g=prismState(p.n,r);
  return 'r = '+g.r.toFixed(0)+'° / i = '+g.i.toFixed(2)+'° / e = '+g.e.toFixed(2)+'° / δ = '+g.delta.toFixed(2)+'°';
}
export function prismAnimation(a){
  const p=prismParams(a.params),r=p.start;
  return '<section class="animation" data-animation-kind="prism-deviation" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="プリズムの偏角"><h4>入射角と偏角</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-prism-graphic>'+prismGraphic(p.n,r)+prismGraph(p,r)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">プリズム内の角度 r（°） <input data-time type="range" min="'+p.min+'" max="'+p.max+'" step="1" value="'+r+'"></label></div><output data-state aria-live="off">'+esc(prismOutput(p,r))+'</output></section>';
}
function angleArc(p,a,b,r,label){
  const a1=pt(p,r,a),a2=pt(p,r,b),l=pt(p,r+14,(a+b)/2);
  return '<path d="M'+xy(a1)+' A'+r+' '+r+' 0 0 1 '+xy(a2)+'" stroke="#9c5b28" fill="none" stroke-width="1.2"/><text x="'+fmt(l[0])+'" y="'+fmt(l[1]+4)+'" text-anchor="middle" font-style="italic">'+label+'</text>';
}
function arrow(a,b){
  const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,m=[(a[0]+b[0])/2,(a[1]+b[1])/2],q=[m[0]-7*ux-3*uy,m[1]-7*uy+3*ux],s=[m[0]-7*ux+3*uy,m[1]-7*uy-3*ux];
  return '<path d="M'+xy(q)+' L'+xy(m)+' L'+xy(s)+'" stroke="#195f99" fill="none" stroke-width="1.5"/>';
}
