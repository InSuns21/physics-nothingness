export function twoLensState(p,d){
  const {a,f1,f2,minD,maxD}=p;
  if(![a,f1,f2,minD,maxD,d].every(Number.isFinite)||!(a>f1&&f1>0&&f2>0&&minD>0&&maxD>minD&&d>=minD&&d<=maxD))throw new RangeError('two lens params');
  const s=a*f1/(a-f1),u=d-s,den=u-f2,parallel=Math.abs(den)<1e-9,plane=Math.abs(u)<1e-9;
  const v=parallel?null:plane?0:f2*u/den;
  return {s,u,v,x:v===null?null:d+v,m:v===null?null:s*f2/(a*den),kind:parallel?'parallel':plane?'plane':v>0?'real':'virtual'};
}
export function twoLensRay(p,d,y0,t0){
  const y1=y0+p.a*t0,t1=t0-y1/p.f1,y2=y1+d*t1,t2=t1-y2/p.f2;
  return {y1,t1,y2,t2};
}
export function twoLensOutput(p,d){
  const s=twoLensState(p,d),fmt=v=>v.toFixed(1);
  const label={parallel:'平行光・有限の像なし',plane:'第二レンズ面で結像',real:'実像',virtual:'虚像'}[s.kind];
  return 'd = '+fmt(d)+' cm / '+label+(s.x===null?'':' / x = '+fmt(s.x)+' cm / M = '+s.m.toFixed(2));
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function twoLensGraphic(p,d){
  const s=twoLensState(p,d),left=-p.a,right=145,X=x=>20+(x-left)*400/(right-left),Y=y=>85-13*y;
  const lens=(x,name)=>'<path d="M'+X(x)+' 26Q'+(X(x)-13)+' 85 '+X(x)+' 144Q'+(X(x)+13)+' 85 '+X(x)+' 26Z" fill="#e7f1f5" stroke="#195f99"/><text x="'+X(x)+'" y="19" text-anchor="middle">'+name+'</text>';
  let rays='';
  for(const t of [-.07,.07]){
    const q=twoLensRay(p,d,0,t);
    rays+='<path d="M'+X(left)+' 85L'+X(0)+' '+Y(q.y1)+'L'+X(d)+' '+Y(q.y2)+'L'+X(right)+' '+Y(q.y2+(right-d)*q.t2)+'" fill="none" stroke="#195f99" stroke-width="2"/>';
    if(d<s.s)rays+='<path d="M'+X(d)+' '+Y(q.y2)+'L'+X(s.s)+' 85" stroke="#75838e" stroke-dasharray="4 3" fill="none"/>';
    if(s.kind==='virtual')rays+='<path d="M'+X(d)+' '+Y(q.y2)+'L'+X(Math.max(left,s.x))+' '+Y(q.y2+(Math.max(left,s.x)-d)*q.t2)+'" stroke="#a4521c" stroke-dasharray="4 3" fill="none"/>';
  }
  const mark=s.x!==null&&s.x>=left&&s.x<=right?'<circle cx="'+X(s.x)+'" cy="85" r="4" fill="#a4521c" data-image-point/><text x="'+X(s.x)+'" y="158" text-anchor="middle">最終像</text>':'';
  return '<svg viewBox="0 0 440 180" role="img" aria-label="軸上の一点から出た二光線が二枚のレンズを通る。"><defs><clipPath id="two-lens-rays"><rect x="20" y="27" width="400" height="116"/></clipPath></defs><path d="M20 85H420" stroke="#75838e" stroke-dasharray="5 4"/>'+lens(0,'L₁')+lens(d,'L₂')+'<g clip-path="url(#two-lens-rays)">'+rays+'</g><circle cx="20" cy="85" r="4" fill="#a4521c"/><text x="20" y="105">物体</text><path d="M'+X(s.s)+' 116V142" stroke="#75838e" stroke-dasharray="4 3"/><text x="'+X(s.s)+'" y="174" text-anchor="middle" font-size="12">L₁のみの像</text>'+mark+'</svg>';
}
export function twoLensAnimation(a){
 const p=a.params;twoLensState(p,p.initialD);
 return '<section class="animation" data-animation-kind="two-lens" data-animation="'+esc(JSON.stringify(p))+'" aria-label="二枚のレンズの光線"><h4>レンズ間隔と光線</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-two-lens-graphic>'+twoLensGraphic(p,p.initialD)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">間隔 d (cm) <input data-time type="range" min="'+p.minD+'" max="'+p.maxD+'" step="0.5" value="'+p.initialD+'"></label></div><output data-state aria-live="off">'+esc(twoLensOutput(p,p.initialD))+'</output></section>';
}
