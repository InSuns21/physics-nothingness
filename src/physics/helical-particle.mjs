const positive=x=>Number.isFinite(x)&&x>0;
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function helixParams(p){
  if(!p||!['B','ratio','u','w'].every(k=>positive(p[k])))throw Error('invalid helix parameters');
  return {B:p.B,ratio:p.ratio,u:p.u,w:p.w};
}
export function helixState(p,k=1,f=0,s=1){
  p=helixParams(p);if(![1,2].includes(k)||!Number.isFinite(f)||f<0||f>1||![1,-1].includes(s))throw Error('invalid helix controls');
  const omega0=p.ratio*p.B,T0=2*Math.PI/omega0,P0=p.u*T0,D0=2*p.w/omega0;
  const omega=k*omega0,T=T0/k,P=P0/k,D=D0/k,r=D/2,z=f*P0,t=z/p.u,a=omega*t;
  const x=r*Math.sin(a),y=-s*r*(1-Math.cos(a)),d=Math.hypot(x,y);
  return {B:k*p.B,k,f,s,omega,T,P,D,r,P0,D0,z,t,x,y,d,u:p.u,w:p.w,vx:p.w*Math.cos(a),vy:-s*p.w*Math.sin(a)};
}
export function helixOutput(h){
  return 'B = '+h.B.toFixed(2)+' T、z = '+h.z.toFixed(3)+' m、t = '+(h.t*1e6).toFixed(3)+' μs、d = '+(h.d*100).toFixed(2)+' cm、P = '+h.P.toFixed(3)+' m、D = '+(h.D*100).toFixed(2)+' cm';
}
export function helixGraphic(h){
  const a=100/h.D0,ox=110,oy=127,px=ox+a*h.x,py=oy-a*h.y;
  const cy=oy+h.s*a*h.r,rr=a*h.r;
  const gx=50,gy=389,gw=320,gh=113;
  const curve=k=>Array.from({length:121},(_,i)=>{const f=i/120;return (gx+gw*f).toFixed(2)+','+(gy-gh*Math.abs(Math.sin(Math.PI*k*f))/k).toFixed(2)}).join(' ');
  return '<svg viewBox="0 0 420 426" role="img" aria-label="検出面上の円軌道と軸からの距離、同一尺度の距離グラフ"><g fill="#263746" font-size="14"><text x="16" y="20">検出面（+z 側から見る）</text><text x="16" y="248">距離 d (cm)</text><text x="225" y="79">青：現在の光点</text><text x="225" y="102">橙：軸からの距離</text><text x="225" y="125">点線：円の軌道</text><text x="225" y="155">電荷 '+(h.s===1?'正':'負')+'</text></g><g stroke="#526474" fill="none"><path d="M16 127H210M110 25V232"/><circle cx="'+ox+'" cy="'+cy+'" r="'+rr+'" stroke-dasharray="4 4"/><path d="M'+ox+' '+oy+'L'+px+' '+py+'" stroke="#a05a1b" stroke-width="2.4"/><path d="M50 259V389H380M50 276H370M50 332.5H370" stroke-dasharray="3 3"/></g><g fill="#263746" font-size="13"><text x="204" y="145">x</text><text x="119" y="36">y</text><text x="95" y="142">O</text><text x="13" y="280">'+(h.D0*100).toFixed(1)+'</text><text x="13" y="337">'+(h.D0*50).toFixed(1)+'</text><text x="36" y="405">0</text><text x="192" y="405">'+(h.P0/2).toFixed(3)+'</text><text x="348" y="405">'+h.P0.toFixed(3)+'</text><text x="373" y="423">z (m)</text></g><circle cx="'+ox+'" cy="'+oy+'" r="3" fill="#263746"/><circle data-helix-spot cx="'+px+'" cy="'+py+'" r="5" fill="#195f99"/><polyline points="'+curve(1)+'" stroke="#195f99" stroke-width="'+(h.k===1?2.6:1.3)+'" opacity="'+(h.k===1?1:.45)+'" fill="none"/><polyline points="'+curve(2)+'" stroke="#a05a1b" stroke-width="'+(h.k===2?2.6:1.3)+'" opacity="'+(h.k===2?1:.45)+'" stroke-dasharray="6 3" fill="none"/><path d="M'+(gx+gw*h.f)+' 259V389" stroke="#526474" stroke-dasharray="3 3"/><circle data-helix-graph cx="'+(gx+gw*h.f)+'" cy="'+(gy-gh*h.d/h.D0)+'" r="4.5" fill="#263746"/></svg>';
}
export function helixAnimation(a){
  const p=helixParams(a.params),h=helixState(p);
  return '<section class="animation" data-animation-kind="helical-particle" data-animation="'+esc(JSON.stringify(p))+'" aria-label="らせん運動と検出面"><h4>検出面の光点と距離グラフ</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-helix-graphic>'+helixGraphic(h)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>磁場 <select data-helix-field><option value="1">B</option><option value="2">2B</option></select></label><label>電荷 <select data-helix-sign><option value="1">正</option><option value="-1">負</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">検出面位置（元の P に対する割合） <input data-time type="range" min="0" max="1" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(helixOutput(h))+'</output></section>';
}
