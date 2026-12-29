export function maskParams(p){
  const {spacingNm,wavelengthNm,intensity}=p;
  if(![spacingNm,wavelengthNm,intensity].every(Number.isFinite)||!(spacingNm>0&&wavelengthNm>0&&intensity>0&&spacingNm/wavelengthNm>=1))throw new RangeError('slit mask params');
  return p;
}
export const maskSets=[[0,1,2,3],[1,2,3],[0,2,3]];
export function maskState(p,q){
  maskParams(p);if(!Number.isFinite(q)||q<0||q>1)throw new RangeError('phase fraction');
  const phi=2*Math.PI*q,c=Math.cos(phi),h=Math.cos(phi/2);
  const normalized=[16*c*c*h*h,(1+2*c)**2,3+2*(c+Math.cos(2*phi)+Math.cos(3*phi))].map(x=>Math.max(0,x));
  const delta=normalized[2]-normalized[1];
  return {q,phi,normalized,delta,sinTheta:q*p.wavelengthNm/p.spacingNm,intensities:normalized.map(x=>x*p.intensity)};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function maskOutput(p,q){
  const s=maskState(p,q);
  return 'φ/π = '+(2*q).toFixed(2)+' / sin θ = '+s.sinTheta.toFixed(3)+' / 全開 '+s.intensities[0].toFixed(2)+'、E '+s.intensities[1].toFixed(2)+'、M '+s.intensities[2].toFixed(2)+' W/m²';
}
export function maskGraphic(p,q){
  const s=maskState(p,q),x=t=>45+365*t,y=v=>192-10*v,yd=v=>280-11*v,colors=['#344652','#195f99','#a4521c'];
  const curve=(key,Y)=>Array.from({length:201},(_,i)=>{const a=maskState(p,i/200),v=key===3?a.delta:a.normalized[key];return (i?'L':'M')+x(i/200).toFixed(2)+' '+Y(v).toFixed(2);}).join(' ');
  const graphs=colors.map((c,i)=>'<path d="'+curve(i,y)+'" fill="none" stroke="'+c+'" stroke-width="2"'+(i===1?' stroke-dasharray="5 3"':'')+'/>'+'<circle cx="'+x(q)+'" cy="'+y(s.normalized[i])+'" r="3.5" fill="'+c+'" data-mask-point="'+i+'"/>').join('');
  const grid=[0,4,8,12,16].map(v=>'<path d="M45 '+y(v)+'H410" stroke="#d6dce1"/><text x="39" y="'+(y(v)+4)+'" text-anchor="end">'+v+'</text>').join('');
  const ticks=[0,.25,.5,.75,1].map((v,i)=>'<path d="M'+x(v)+' 192v4M'+x(v)+' 326v4" stroke="#768591"/><text x="'+x(v)+'" y="348" text-anchor="middle">'+['0','0.5','1','1.5','2'][i]+'</text>').join('');
  const maskLegend=maskSets.map((set,i)=>'<text x="'+(47+i*127)+'" y="19" fill="'+colors[i]+'">'+['全開','端 E','内側 M'][i]+'</text>'+[0,1,2,3].map(j=>'<rect x="'+(98+i*127+j*7)+'" y="8" width="5" height="13" fill="'+(set.includes(j)?colors[i]:'#d6dce1')+'"/>').join('')).join('');
  return '<svg viewBox="0 0 440 374" role="img" aria-label="全開と二種類の遮蔽の規格化強度、及び内側と端の強度差のグラフ。位相差を示す縦線と選択値の点。">'+maskLegend+'<text x="47" y="31">I/I₀</text>'+grid+'<path d="M45 32V192H410M45 234V326H410M45 280H410" fill="none" stroke="#52616b"/><text x="45" y="226">(I_M−I_E)/I₀</text><text x="39" y="239" text-anchor="end">4</text><text x="39" y="284" text-anchor="end">0</text><text x="39" y="328" text-anchor="end">−4</text><path d="M'+x(q)+' 32V326" stroke="#768591" stroke-dasharray="4 4"/>'+graphs+'<path d="'+curve(3,yd)+'" fill="none" stroke="#344652" stroke-width="2"/><circle cx="'+x(q)+'" cy="'+yd(s.delta)+'" r="3.5" fill="#344652" data-delta-point/>'+ticks+'<text x="228" y="368" text-anchor="middle">位相差 φ/π</text></svg>';
}
export function maskAnimation(a){
  const p=maskParams(a.params);
  return '<section class="animation" data-animation-kind="slit-masks" data-animation="'+esc(JSON.stringify(p))+'" aria-label="少数スリットの解説アニメーション"><h4>遮蔽位置と観測方向</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-mask-graphic>'+maskGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">位相差 φ/(2π) <input data-time type="range" min="0" max="1" step="0.001" value="0"></label><button type="button" data-probe="0.25">P</button><button type="button" data-probe="0.3333333333333333">Q</button></div><output data-state aria-live="off">'+esc(maskOutput(p,0))+'</output></section>';
}
