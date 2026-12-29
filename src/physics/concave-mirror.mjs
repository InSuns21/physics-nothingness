// Signed paraxial mirror geometry: x>0 in front of the mirror, y>0 upward.
export function concaveState(p,a){
  const {f,h,maxPaper}=p;
  if(![f,h,maxPaper,a].every(Number.isFinite)||f<=0||h<=0||maxPaper<=f||a<=0)throw new RangeError('invalid mirror parameters');
  if(a===f)return {a,b:null,m:null,kind:'parallel',onPaper:false};
  const b=f*a/(a-f),m=-b/a;
  return {a,b,m,kind:b>0?'real':'virtual',onPaper:b>0&&b<=maxPaper};
}
export function mirrorRays(p,a,x){
  return {parallel:p.h*(1-x/p.f),vertex:-p.h*x/a};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
export function concaveOutput(p,a){
  const s=concaveState(p,a);
  if(s.kind==='parallel')return 'a = '+a.toFixed(1)+' cm / 平行光（有限の像なし）';
  return 'a = '+a.toFixed(1)+' cm / b = '+s.b.toFixed(1)+' cm / 倍率 '+s.m.toFixed(2)+' / '+(s.kind==='real'?'倒立実像・'+(s.onPaper?'紙に投影可能':'紙の可動範囲外'):'正立虚像・紙に投影不可');
}
export function concaveGraphic(p,a,centerRay=false){
  const s=concaveState(p,a), X=x=>240-2.4*x,Y=y=>96-7*y;
  const line=(x1,y1,x2,y2,c,dash='')=>'<path d="M'+X(x1).toFixed(2)+' '+Y(y1).toFixed(2)+'L'+X(x2).toFixed(2)+' '+Y(y2).toFixed(2)+'" stroke="'+c+'" stroke-width="1.8" fill="none"'+(dash?' stroke-dasharray="4 3"':'')+'/>';
  const arrow=(x,y,c,dash='')=>line(x,0,x,y,c,dash)+line(x,y,x-1.5,y-Math.sign(y)*.45,c,dash)+line(x,y,x+1.5,y-Math.sign(y)*.45,c,dash);
  const mark=(x,label)=>'<circle cx="'+X(x)+'" cy="96" r="2.7" fill="#344652"/><text x="'+X(x)+'" y="112" text-anchor="middle">'+label+'</text>';
  const ray=(y0,c)=>line(a,p.h,0,y0,c)+line(0,y0,80,y0===0?mirrorRays(p,a,80).vertex:mirrorRays(p,a,80).parallel,c);
  let rays=ray(p.h,'#195f99')+ray(0,'#a4521c');
  if(s.kind==='virtual')rays+=line(0,p.h,-80,mirrorRays(p,a,-80).parallel,'#195f99','d')+line(0,0,-80,mirrorRays(p,a,-80).vertex,'#a4521c','d');
  if(centerRay&&a!==2*p.f){
    const cy=2*p.f*p.h/(2*p.f-a);
    rays+=line(a,p.h,0,cy,'#52616b')+line(0,cy,80,cy*(1-80/(2*p.f)),'#52616b');
    if(s.kind==='virtual')rays+=line(0,cy,-80,cy*(1+80/(2*p.f)),'#52616b','d');
  }
  const visible=s.b!==null&&Math.abs(s.b)<=80&&Math.abs(s.m*p.h)<=11;
  const image=visible?arrow(s.b,s.m*p.h,'#7b3f94',s.kind==='virtual'?'d':''):'';
  const paper=s.onPaper&&visible?'<path d="M'+X(s.b)+' 106V172" stroke="#52616b" stroke-width="2" stroke-dasharray="3 3" data-mirror-paper/>':'';
  const imageNote=s.kind==='parallel'?'有限の像なし':!visible?'像は表示範囲外':s.kind==='real'?'紫：実像（倒立）':'紫：虚像（正立）';
  return '<svg viewBox="0 0 440 192" role="img" aria-label="凹面鏡の近軸光線。'+imageNote+'"><path d="M35 96H435" stroke="#9aa7ae" stroke-dasharray="4 3"/><path d="M236 25Q244 96 236 167" stroke="#344652" stroke-width="3" fill="none"/><path d="M240 24V168" stroke="#9aa7ae" stroke-dasharray="2 4"/>'+paper+rays+arrow(a,p.h,'#344652')+image+mark(2*p.f,'C')+mark(p.f,'F')+mark(0,'V')+'<text x="240" y="17" text-anchor="middle">凹面鏡</text><text x="12" y="17">黒：物体</text><text x="12" y="34">青：平行入射</text><text x="12" y="51">橙：頂点反射</text><text x="12" y="182">'+imageNote+'</text></svg>';
}
export function concaveAnimation(a){
 const p=a.params;
 return '<section class="animation" data-animation-kind="concave-mirror" data-animation="'+esc(JSON.stringify(p))+'" aria-label="凹面鏡の解説アニメーション"><h4>物体位置と反射光線</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-concave-graphic>'+concaveGraphic(p,p.initialA)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">物体距離 a (cm) <input data-time type="range" min="10" max="70" step="0.5" value="'+p.initialA+'"></label></div><output data-state aria-live="off">'+esc(concaveOutput(p,p.initialA))+'</output></section>';
}
