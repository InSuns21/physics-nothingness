// SI calculations, microseconds only at UI boundary.
export function reversalParams(p){
  for(const k of ['ratio','initialSpeed','field1','field2','switchUs','length'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
  if(p.switchUs*1e-6>=p.initialSpeed/(p.ratio*p.field1))throw new RangeError('switch must precede turn');
  for(const mode of ['A','B'])if(reversalTrial(p,mode).turnX>=p.length)throw new RangeError('field clearance');
  return {...p};
}
export function reversalTrial(p,mode){
  if(!['A','B'].includes(mode))throw new RangeError('trial');
  const a1=p.ratio*p.field1,a2=p.ratio*(mode==='A'?p.field1:p.field2),ts=mode==='A'?0:p.switchUs*1e-6,vs=p.initialSpeed-a1*ts,xs=p.initialSpeed*ts-a1*ts*ts/2;
  const turn=ts+vs/a2,turnX=xs+vs*vs/(2*a2),end=turn+Math.sqrt(2*turnX/a2);
  return {a1,a2,ts,vs,xs,turn,turnX,end};
}
export function reversalState(p,mode,us){
  const tr=reversalTrial(p,mode),t=us*1e-6;
  if(!Number.isFinite(t)||t<0||t>tr.end+1e-12)throw new RangeError('time');
  const dt=Math.max(0,t-tr.ts),before=t<tr.ts,v=before?p.initialSpeed-tr.a1*t:tr.vs-tr.a2*dt;
  let x=before?p.initialSpeed*t-tr.a1*t*t/2:tr.xs+tr.vs*dt-tr.a2*dt*dt/2;
  if(Math.abs(x)<1e-12)x=0;
  return {...tr,mode,t,x,v,field:before?p.field1:mode==='A'?p.field1:p.field2,a:before?-tr.a1:-tr.a2};
}
export function reversalOutput(s){return '試行 '+s.mode+' / t = '+(s.t*1e6).toFixed(2)+' μs / x = '+(s.x*100).toFixed(2)+' cm / v = '+(s.v/1000).toFixed(3)+' km/s / E = '+s.field.toFixed(0)+' N/C';}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function reversalGraphic(p,mode,us){
  const s=reversalState(p,mode,us),T=s.end*1e6,gx=u=>55+290*u/T,px=x=>55+290*x/p.length,vy=v=>350-50*v/p.initialSpeed,xy=x=>258-70*x/s.turnX;
  const curve=f=>Array.from({length:101},(_,i)=>{const u=T*i/100,a=reversalState(p,mode,u);return (i?'L':'M')+gx(u).toFixed(3)+' '+f(a).toFixed(3);}).join(' ');
  const line=(x,y,len,color)=>'<path d="M'+x+' '+y+'h'+len+'l'+(-Math.sign(len)*7)+' -5m'+(Math.sign(len)*7)+' 5l'+(-Math.sign(len)*7)+' 5" stroke="'+color+'" stroke-width="2" fill="none"/>';
  return '<svg viewBox="0 0 400 450" role="img" aria-label="粒子の位置、電場、位置時刻グラフ、速度時刻グラフを同期。">'
    +'<rect x="55" y="32" width="290" height="96" fill="#e8f3f8" stroke="#435462" stroke-dasharray="4 3"/><path d="M55 95H345" stroke="#435462"/><text x="55" y="20">電場 E</text>'+[75,155,235].map(x=>line(x,48,45*s.field/Math.max(p.field1,p.field2),'#195f99')).join('')
    +'<circle data-reversal-body cx="'+px(s.x)+'" cy="95" r="8" fill="white" stroke="#435462" stroke-width="2"/><path d="M'+(px(s.x)-4)+' 95h8" stroke="#435462"/>'+(Math.abs(s.v)>1e-6?line(px(s.x),112,45*s.v/p.initialSpeed,'#9b4d19'):'')+'<text x="55" y="147" text-anchor="middle">0</text><text x="345" y="147" text-anchor="middle">'+(p.length*100).toFixed(0)+' cm</text>'
    +'<path d="M55 180V258H355M55 294V410M55 350H355" stroke="#435462" stroke-width="1.5" fill="none"/><path d="'+curve(a=>xy(a.x))+'" stroke="#195f99" stroke-width="2" fill="none"/><path d="'+curve(a=>vy(a.v))+'" stroke="#9b4d19" stroke-width="2" fill="none"/>'
    +(mode==='B'?'<path d="M'+gx(s.ts*1e6)+' 180V410" stroke="#64748b" stroke-dasharray="4 3"/>':'')+'<path d="M'+gx(us)+' 180V410" stroke="#64748b" stroke-dasharray="2 3"/><circle data-reversal-position cx="'+gx(us)+'" cy="'+xy(s.x)+'" r="4" fill="#195f99"/><circle data-reversal-velocity cx="'+gx(us)+'" cy="'+vy(s.v)+'" r="4" fill="#9b4d19"/>'
    +'<text x="55" y="172">x (cm)</text><text x="48" y="192" text-anchor="end">'+(s.turnX*100).toFixed(1)+'</text><text x="48" y="262" text-anchor="end">0</text><text x="55" y="287">v (km/s)</text><text x="48" y="305" text-anchor="end">'+(p.initialSpeed/1000).toFixed(0)+'</text><text x="48" y="354" text-anchor="end">0</text><text x="48" y="405" text-anchor="end">−'+(p.initialSpeed/1000).toFixed(0)+'</text><text x="55" y="430" text-anchor="middle">0</text><text x="345" y="430" text-anchor="middle">'+T.toFixed(1)+'</text><text x="355" y="446" text-anchor="end">t (μs)</text></svg>';
}
export function reversalAnimation(a){
  const p=reversalParams(a.params),T=reversalTrial(p,'A').end*1e6;
  return '<section class="animation" data-animation-kind="electric-reversal" data-animation="'+esc(JSON.stringify(p))+'" aria-label="電場で折り返す粒子の解説アニメーション"><h4>電場と折返し運動</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-reversal-graphic>'+reversalGraphic(p,'A',0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>試行 <select data-trial><option value="A">A：一定</option><option value="B">B：切替</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 (μs)<input data-time type="range" min="0" max="'+T+'" step="any" value="0"></label></div><output data-state aria-live="off">'+reversalOutput(reversalState(p,'A',0))+'</output></section>';
}
