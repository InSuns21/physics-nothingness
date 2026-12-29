// Closed loop, translating at fixed speed through a finite uniform field. All quantities SI.
export function loopParams(p){
  for(const k of ['a','h','width','B','v','R'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
  if(p.width<=p.a)throw new RangeError('field wider than loop required');
  return {...p};
}
// u: distance behind the rightmost (leading) point. Triangle apex leads.
export function slice(p,shape,u){
  if(!['rect','tri'].includes(shape))throw new RangeError('shape');
  return shape==='rect'?p.h/2:p.h*u/p.a;
}
export function primitive(p,shape,u){
  const x=Math.max(0,Math.min(p.a,u));
  return shape==='rect'?p.h*x/2:p.h*x*x/(2*p.a);
}
export function loopState(p,shape,t){
  const T=p.a/p.v,S=p.width/p.v,end=S+T;
  if(!Number.isFinite(t)||t<0||t>end+1e-10)throw new RangeError('time');
  const x=p.v*Math.min(t,end), area=primitive(p,shape,x)-primitive(p,shape,x-p.width);
  // Right-hand values at the ideal sharp boundaries; derivative at jumps is not defined.
  const L=t<T?slice(p,shape,x):t>=S&&t<end?slice(p,shape,x-p.width):0;
  const sign=t<T?-1:t>=S&&t<end?1:0,emf=sign*p.B*p.v*L,I=emf/p.R;
  const F=p.B*Math.abs(I)*L,P=p.R*I*I;
  const G=u=>shape==='rect'?(p.h/2)**2*u:p.h**2*u**3/(3*p.a**2);
  const c=p.B**2*p.v/p.R;
  const heat=c*(G(Math.min(p.a,x))+G(Math.max(0,Math.min(p.a,x-p.width))));
  return {t,x,T,S,end,area,flux:p.B*area,emf,I,F,P,heat};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const n=x=>x.toFixed(3);
export function loopOutput(s){return 't = '+s.t.toFixed(2)+' s / 磁束 = '+(s.flux*1000).toFixed(2)+' mWb / I = '+s.I.toFixed(3)+' A / 外力 = '+s.F.toFixed(3)+' N / 熱 = '+(s.heat*1000).toFixed(2)+' mJ';}
function polygon(p,shape,x,coord,y,scale){
  return (shape==='rect'?[[x-p.a,-p.h/4],[x,-p.h/4],[x,p.h/4],[x-p.a,p.h/4]]:[[x-p.a,-p.h/2],[x,0],[x-p.a,p.h/2]]).map(([u,w])=>n(coord(u))+','+n(y+w*scale)).join(' ');
}
export function loopGraphic(p,shape,t){
  const s=loopState(p,shape,t),scale=280/(p.width+2*p.a),coord=x=>60+(x+p.a)*scale,y=103;
  const left=coord(0),right=coord(p.width),height=p.h*scale+30,top=y-height/2;
  const gx=t=>55+295*t/s.end,iy=I=>249-62*I/(p.B*p.v*p.h/p.R),poly=polygon(p,shape,s.x,coord,y,scale);
  const A=p.B*p.v*p.h/p.R;
  const d=shape==='rect'
    ?'M'+gx(0)+' '+iy(-A/2)+'H'+gx(s.T)+'V'+iy(0)+'H'+gx(s.S)+'V'+iy(A/2)+'H'+gx(s.end)+'V'+iy(0)
    :'M'+gx(0)+' '+iy(0)+'L'+gx(s.T)+' '+iy(-A)+'V'+iy(0)+'H'+gx(s.S)+'L'+gx(s.end)+' '+iy(A)+'V'+iy(0);
  const arrow=(x1,x2,yy,color)=>'<path d="M'+x1+' '+yy+'H'+x2+'l'+(x1<x2?-7:7)+' -4m'+(x1<x2?7:-7)+' 4l'+(x1<x2?-7:7)+' 4" stroke="'+color+'" stroke-width="2" fill="none"/>';
  return '<svg viewBox="0 0 400 350" role="img" aria-label="導線と磁場の重なり、等速運動に必要な外力と符号付き電流のグラフ。"><defs><clipPath id="em004-field-clip"><rect x="'+left+'" y="'+top+'" width="'+(right-left)+'" height="'+height+'"/></clipPath></defs>'
    +'<rect x="'+left+'" y="'+top+'" width="'+(right-left)+'" height="'+height+'" fill="#e8f3f8" stroke="#64748b" stroke-dasharray="4 3"/>'
    +Array.from({length:5},(_,i)=>[y-31,y+31].map(yy=>'<text x="'+(left+(right-left)*(i+.5)/5)+'" y="'+yy+'" text-anchor="middle" fill="#64748b">×</text>').join('')).join('')
    +'<text x="'+((left+right)/2)+'" y="20" text-anchor="middle">一様磁場 B（奥向き）</text>'
    +'<polygon points="'+poly+'" fill="#93c5fd" fill-opacity=".5" clip-path="url(#em004-field-clip)"/><polygon data-loop-body points="'+poly+'" stroke="#293941" stroke-width="2.5" fill="none"/>'
    +'<text x="60" y="170">重なり：青</text><text x="340" y="170" text-anchor="end">'+(s.I<0?'反時計回り':s.I>0?'時計回り':'電流なし')+'</text>'
    +(s.F>0?arrow(coord(s.x-p.a/2),coord(s.x-p.a/2)+30,145,'#9b4d19')+'<text x="'+coord(s.x-p.a/2)+'" y="139" text-anchor="middle">外力</text>':'')
    +'<path d="M55 181V315M55 249H355" stroke="#435462" fill="none"/><text x="55" y="181">I (A)</text><text x="47" y="'+(iy(A)+4)+'" text-anchor="end">'+A.toFixed(2)+'</text><text x="47" y="253" text-anchor="end">0</text><text x="47" y="'+(iy(-A)+4)+'" text-anchor="end">−'+A.toFixed(2)+'</text>'
    +'<path d="'+d+'" stroke="#195f99" stroke-width="2" fill="none"/><path d="M'+gx(t)+' 185V315" stroke="#64748b" stroke-dasharray="3 3"/><circle data-loop-point cx="'+gx(t)+'" cy="'+iy(s.I)+'" r="4" fill="#9b4d19"/>'
    +[0,s.T,s.S,s.end].map(u=>'<text x="'+gx(u)+'" y="332" text-anchor="middle">'+u.toFixed(1)+'</text>').join('')+'<text x="393" y="332" text-anchor="end">t (s)</text></svg>';
}
export function loopAnimation(a){
  const p=loopParams(a.params),s=loopState(p,'rect',0);
  return '<section class="animation" data-animation-kind="flux-loop" data-animation="'+esc(JSON.stringify(p))+'" aria-label="磁場と導線の重なりの解説アニメーション"><h4>磁束・電流・外力の変化</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-loop-graphic>'+loopGraphic(p,'rect',0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>回路 <select data-trial><option value="rect">長方形</option><option value="tri">三角形</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 (s)<input data-time type="range" min="0" max="'+s.end+'" step="any" value="0"></label></div><output data-state aria-live="off">'+loopOutput(s)+'</output></section>';
}
