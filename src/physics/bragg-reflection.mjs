const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function braggParams(p){
  if(!Number.isFinite(p.d)||p.d<=0||!Array.isArray(p.wavelengths)||p.wavelengths.length!==2||!p.wavelengths.every(x=>Number.isFinite(x)&&x>0))throw Error('bragg params');
  return {d:p.d,wavelengths:[...p.wavelengths]};
}
export function braggState(p,s){
  if(!Number.isFinite(s)||s<=0||s>=1)throw Error('sin theta must lie strictly between 0 and 1');
  const theta=Math.asin(s),delta=2*p.d*s;
  return {s,theta,beta:2*theta*180/Math.PI,delta,lines:p.wavelengths.map(lambda=>{
    const ratio=delta/lambda,phase=2*Math.PI*ratio;
    return {lambda,ratio,phase,intensity:Math.cos(phase/2)**2,peak:Math.abs(ratio-Math.round(ratio))<1e-9&&ratio>=1-1e-9};
  })};
}
export function braggOrders(p,lambda){
  if(!Number.isFinite(lambda)||lambda<=0)throw Error('wavelength');
  const out=[];
  for(let n=1;n*lambda<2*p.d-1e-12*Math.max(lambda,2*p.d);n++)out.push({n,s:n*lambda/(2*p.d)});
  return out;
}
const pt=(x,y)=>x.toFixed(2)+' '+y.toFixed(2);
export function braggGraphic(s){
  const c=Math.cos(s.theta),sn=s.s,L=90;
  const rays=[105,145].map(y=>'<path d="M'+pt(180-L*c,y-L*sn)+' L'+pt(180,y)+' L'+pt(180+L*c,y-L*sn)+'" fill="none" stroke="#195f99" stroke-width="2.5"/><circle cx="180" cy="'+y+'" r="3" fill="#172c3e"/>').join('');
  const phase=s.lines.map((x,i)=>{
    const cx=110+i*140,cy=206,r=23,color=i===0?'#195f99':'#9b4d19';
    const dx=r*Math.cos(x.phase),dy=-r*Math.sin(x.phase);
    return '<g><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="#a7b4bc"/><path d="M'+cx+' '+cy+'h'+r+'" stroke="#64748b" stroke-width="5" opacity=".55"/><path d="M'+cx+' '+cy+'L'+pt(cx+dx,cy+dy)+'" stroke="'+color+'" stroke-width="2.5"/><circle cx="'+(cx+dx)+'" cy="'+(cy+dy)+'" r="3" fill="'+color+'"/><text x="'+cx+'" y="174" text-anchor="middle">'+(i===0?'A':'B')+'：'+(x.peak?'強め合う':'位相差あり')+'</text><rect x="'+(cx-49)+'" y="238" width="98" height="9" fill="#e2e8ee"/><rect x="'+(cx-49)+'" y="238" width="'+(98*x.intensity).toFixed(3)+'" height="9" fill="'+color+'"/></g>';
  }).join('');
  return '<svg viewBox="0 0 360 258" role="img" aria-label="隣接する結晶面からの反射光と二波長の位相ベクトル、二面の相対強度"><path d="M43 105H317M43 145H317" stroke="#64748b" stroke-width="2" fill="none"/>'+rays+'<path d="M180 105h36M216 105A36 36 0 0 0 '+pt(180+36*c,105-36*sn)+'" stroke="#9b4d19" fill="none"/><text x="221" y="98">θ</text><text x="42" y="18">入射</text><text x="318" y="18" text-anchor="end">反射</text>'+phase+'</svg>';
}
export function braggOutput(s){return 'sin θ = '+s.s.toFixed(3)+'、β = '+s.beta.toFixed(1)+'°、経路差 = '+s.delta.toFixed(3)+' nm、'+s.lines.map((x,i)=>(i===0?'A':'B')+'：Δ/λ = '+x.ratio.toFixed(3)+'、相対強度 '+x.intensity.toFixed(3)+(x.peak?'（強め合い）':'')).join(' ／ ');}
export function braggAnimation(a){
  const p=braggParams(a.params),s=braggState(p,.2);
  return '<section class="animation" data-animation-kind="bragg-reflection" data-animation="'+esc(JSON.stringify(p))+'" aria-label="ブラッグ反射の解説アニメーション"><p>'+esc(a.learningGoal)+'</p><div data-bragg-graphic>'+braggGraphic(s)+'</div><div class="controls"><label class="slider-label">角度 sin θ <input data-time type="range" min="0.01" max="0.99" step="0.001" value="0.2"></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button></div><output data-state aria-live="off">'+esc(braggOutput(s))+'</output><p class="caption">'+esc(a.caption)+'</p></section>';
}
