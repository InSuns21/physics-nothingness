const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function fieldParams(p){
  if(!p||!['A','l','R','B1','B2','t1','h','t2'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.B2<=p.B1)throw Error('invalid parameters');
  return p;
}
export function fieldState(p,t){
  fieldParams(p);
  const end=p.t1+p.h+p.t2,fall=p.t1+p.h,delta=p.B2-p.B1;
  if(!Number.isFinite(t)||t<0||t>end+1e-10)throw Error('invalid time');
  t=Math.min(t,end);
  if(Math.abs(t-p.t1)<1e-12)t=p.t1;
  if(Math.abs(t-fall)<1e-12)t=fall;
  if(Math.abs(t-end)<1e-12)t=end;
  const B=t<p.t1?p.B1+delta*t/p.t1:t<fall?p.B2:t<end?p.B2-delta*(t-fall)/p.t2:p.B1;
  const I=t<p.t1?-p.A*delta/(p.R*p.t1):t<fall?0:t<end?p.A*delta/(p.R*p.t2):0;
  const I1=-p.A*delta/(p.R*p.t1),I2=p.A*delta/(p.R*p.t2);
  const Q=p.R*(I1**2*Math.min(t,p.t1)+I2**2*Math.max(0,t-fall));
  const J=-p.A*p.l*(B*B-p.B1*p.B1)/(2*p.R);
  return {B,I,F:p.l*I*B,J,Q};
}
const fmt=(n,k=3)=>Math.abs(n)<1e-12?'0':n.toPrecision(k);
export function fieldDevice(p,t){
  const {I,B,F}=fieldState(p,t),sg=Math.sign(I);
  const arrow=(x,y,dx,dy,color)=>{const a=x+dx,b=y+dy,len=Math.hypot(dx,dy);if(!len)return '';const ux=dx/len,uy=dy/len;return '<path d="M'+x+' '+y+'L'+a+' '+b+'M'+(a-8*ux+4*uy)+' '+(b-8*uy-4*ux)+'L'+a+' '+b+'L'+(a-8*ux-4*uy)+' '+(b-8*uy+4*ux)+'" fill="none" stroke="'+color+'" stroke-width="2.5"/>';};
  const fields=Array.from({length:6},(_,i)=>'<text x="'+(151+59*(i%3))+'" y="'+(64+36*Math.floor(i/3))+'" font-size="20" fill="#195f99" opacity="'+(0.25+0.75*B/p.B2)+'">⊙</text>').join('');
  return '<svg viewBox="0 0 420 172" role="img" aria-label="固定枠、電流と磁気力の向き"><path d="M108 35H312V133H234l-6 -6-10 12-10 -12-10 12-10 -12-6 6H108Z" fill="none" stroke="#344454" stroke-width="2.5"/><path d="M108 35l-10 -10m10 108 -10 10m214 -108 10 -10m-10 108 10 10" stroke="#617383" stroke-width="2"/>'+fields+arrow(312,95+sg*10,0,-sg*26,'#195f99')+arrow(108,84,-sg*35,0,'#a64b21')+arrow(312,84,sg*35,0,'#a64b21')+arrow(210,35,0,-sg*25,'#a64b21')+arrow(210,133,0,sg*25,'#a64b21')+'<g fill="#263746" font-size="12" text-anchor="middle"><text x="210" y="19">固定枠</text><text x="210" y="83">B = '+fmt(B)+' T</text><text x="210" y="119">I = '+fmt(I)+' A</text><text x="366" y="103">F右</text><text x="366" y="119">'+fmt(F)+' N</text><text x="40" y="163">青：電流</text><text x="157" y="163">茶：磁気力</text></g></svg>';
}
export function fieldGraph(p,t){
  const s=fieldState(p,t),end=p.t1+p.h+p.t2,fall=p.t1+p.h,d=p.B2-p.B1,I1=-p.A*d/(p.R*p.t1),I2=p.A*d/(p.R*p.t2),im=Math.max(-I1,I2),fm=p.l*p.B2*im,qm=fieldState(p,end).Q;
  const X=v=>78+310*v/end,Y=(j,v)=>[58,122,188,249][j]-24*v;
  const line=(j,points,c)=>'<path d="'+points.map(([a,b],i)=>(i?'L':'M')+X(a)+' '+Y(j,b)).join('')+'" fill="none" stroke="'+c+'" stroke-width="2.6"/>';
  const seg=(j,a,b,v,w,c)=>line(j,[[a,v],[b,w]],c);
  const q1=fieldState(p,p.t1).Q, x=X(t);
  return '<svg viewBox="0 0 420 278" role="img" aria-label="磁場、電流、右辺磁気力、蓄積熱量の同期グラフ"><g stroke="#94a3b8" fill="none"><path d="M78 9V253M78 58H388M78 122H388M78 188H388M78 249H388"/>'+[p.t1,fall,end].map(a=>'<path d="M'+X(a)+' 9V253" stroke-dasharray="3 4"/>').join('')+'</g>'+line(0,[[0,p.B1/p.B2],[p.t1,1],[fall,1],[end,p.B1/p.B2]],'#195f99')+seg(1,0,p.t1,I1/im,I1/im,'#195f99')+seg(1,p.t1,fall,0,0,'#195f99')+seg(1,fall,end,I2/im,I2/im,'#195f99')+seg(2,0,p.t1,p.l*I1*p.B1/fm,p.l*I1*p.B2/fm,'#a64b21')+seg(2,p.t1,fall,0,0,'#a64b21')+seg(2,fall,end,p.l*I2*p.B2/fm,p.l*I2*p.B1/fm,'#a64b21')+line(3,[[0,0],[p.t1,q1/qm],[fall,q1/qm],[end,1]],'#a64b21')+'<g font-size="12" fill="#263746" text-anchor="end"><text x="72" y="17">B / B₂</text><text x="72" y="38">1</text><text x="72" y="62">0</text><text x="72" y="85">I / I最大</text><text x="72" y="126">0</text><text x="72" y="151">F / F最大</text><text x="72" y="192">0</text><text x="72" y="218">Q / Q全体</text><text x="72" y="253">0</text></g>'+[0,p.t1,fall,end].map(a=>'<text x="'+X(a)+'" y="270" text-anchor="middle" font-size="11">'+Number(a.toFixed(3))+'</text>').join('')+'<text x="416" y="270" text-anchor="end" font-size="11">s</text><path d="M'+x+' 9V253" stroke="#334155" stroke-width="1.2"/>'+[[0,s.B/p.B2],[1,s.I/im],[2,s.F/fm],[3,s.Q/qm]].map(([j,v])=>'<circle cx="'+x+'" cy="'+Y(j,v)+'" r="3.5" fill="white" stroke="#334155" stroke-width="1.5"/>').join('')+'</svg>';
}
export function fieldOutput(p,t){const s=fieldState(p,t);return 't='+fmt(t)+' s / B='+fmt(s.B)+' T / I='+fmt(s.I)+' A / F右='+fmt(s.F)+' N / 累積力積='+fmt(s.J)+' N·s / 累積熱量='+fmt(s.Q)+' J';}
export function fieldAnimation(a){
 const p=fieldParams(a.params),end=p.t1+p.h+p.t2;
 return '<section class="animation" aria-label="磁場と力積の同期表示" data-animation-kind="field-cycle-impulse" data-animation="'+esc(JSON.stringify(p))+'"><h4>磁場と右辺の力</h4><p>'+esc(a.learningGoal)+'</p><div data-field-device>'+fieldDevice(p,0)+'</div><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="'+end+'" step="0.005" value="0"></label></div><output data-state aria-live="off">'+esc(fieldOutput(p,0))+'</output><div data-field-graph>'+fieldGraph(p,0)+'</div><p class="caption">'+esc(a.caption)+'</p></section>';
}
