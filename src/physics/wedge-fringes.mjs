// Length and x in mm; thickness and wavelength in μm.
export function wedgeParams(p){
  const {length,height,wavelength,maxLift,liquidIndex}=p;
  if(![length,height,wavelength,maxLift,liquidIndex].every(Number.isFinite)||!(length>0&&height>0&&wavelength>0&&maxLift>=0&&maxLift<height&&liquidIndex>1&&liquidIndex<1.5))throw new RangeError('wedge params');
  return p;
}
export function wedgeState(p,lift=0,index=1){
  wedgeParams(p);
  if(!Number.isFinite(lift)||lift<0||lift>p.maxLift||![1,p.liquidIndex].includes(index))throw new RangeError('wedge state');
  const slope=(p.height-lift)/p.length,step=p.wavelength/(2*index),spacing=step/slope;
  const first=Math.ceil(lift/step-1e-9),last=Math.floor(p.height/step+1e-9);
  const dark=Array.from({length:Math.max(0,last-first+1)},(_,i)=>({order:first+i,x:Math.max(0,Math.min(p.length,((first+i)*step-lift)/slope))}));
  const thickness=x=>lift+slope*x;
  const intensity=x=>Math.sin(Math.PI*thickness(x)/step)**2;
  return {slope,spacing,dark,thickness,intensity};
}
export function wedgeOutput(p,lift,index){
  const s=wedgeState(p,lift,index);
  return '左端 = '+lift.toFixed(2)+' μm / 縞間隔 = '+s.spacing.toFixed(2)+' mm / 暗線 '+s.dark.length+' 本';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function wedgeGraphic(p,lift,index){
  const s=wedgeState(p,lift,index), X=x=>48+340*x/p.length,Y=d=>128-75*d/p.height;
  const strip=Array.from({length:340},(_,i)=>{const v=Math.round(28+210*s.intensity(p.length*(i+.5)/340));return '<rect x="'+(48+i)+'" y="178" width="1.05" height="42" fill="rgb('+v+','+v+','+v+')"/>';}).join('');
  const marks=s.dark.map(({x,order})=>'<path d="M'+X(x).toFixed(3)+' 222v8" stroke="#435462" data-dark-order="'+order+'"/>').join('');
  return '<svg viewBox="0 0 440 274" role="img" aria-label="ガラス板の断面と同じ位置の反射干渉縞。暗線位置を下端に目盛で示す。"><rect x="48" y="128" width="340" height="16" fill="#d6e6ef" stroke="#435462"/><path d="M48 '+Y(lift)+'L388 '+Y(p.height)+'V'+(Y(p.height)-16)+'L48 '+(Y(lift)-16)+'Z" fill="#d6e6ef" stroke="#435462"/><path d="M48 '+Y(lift)+'V128M388 '+Y(p.height)+'V128" stroke="#435462" stroke-dasharray="3 3"/><text x="218" y="17" text-anchor="middle">側面（厚さを誇張）</text><text x="218" y="140" text-anchor="middle">下板</text><text x="48" y="166">上から観察した反射光</text>'+strip+'<rect x="48" y="178" width="340" height="42" fill="none" stroke="#435462"/>'+marks+'<text x="48" y="246" text-anchor="middle">0</text><text x="388" y="246" text-anchor="middle">'+p.length+'</text><text x="218" y="266" text-anchor="middle">位置 x (mm)</text></svg>';
}
export function wedgeAnimation(a){
  const p=wedgeParams(a.params);
  return '<section class="animation" data-animation-kind="wedge-fringes" data-animation="'+esc(JSON.stringify(p))+'" aria-label="くさび形薄膜の解説アニメーション"><h4>隙間の厚さと反射干渉縞</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-wedge-graphic>'+wedgeGraphic(p,0,1)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">左端の高さ (μm) <input data-time type="range" min="0" max="'+p.maxLift+'" step="0.01" value="0"></label><label>隙間の媒質 <select data-medium><option value="1">空気</option><option value="'+p.liquidIndex+'">液体</option></select></label></div><output data-state aria-live="off">'+wedgeOutput(p,0,1)+'</output></section>';
}
