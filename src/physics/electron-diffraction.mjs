// Ideal forward diffraction angles, no intensity or instrument model.
export function diffractionParams(p){
  for(const k of ['slope','min','max','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
  if(!Number.isFinite(p.offset)||p.min>=p.max||p.min+p.offset<=0)throw new RangeError('voltage range');
  if(!Array.isArray(p.orders)||!p.orders.length||new Set(p.orders).size!==p.orders.length||p.orders.some(n=>!Number.isInteger(n)||n<1))throw new RangeError('orders');
  return {...p,orders:[...p.orders]};
}
export function diffractionState(p,V,j){
  if(!Number.isFinite(V)||V<p.min||V>p.max||!p.orders.includes(j))throw new RangeError('voltage or order');
  const Y=p.slope*(V+p.offset),limit=Math.sqrt(Y),boundary=j*j;
  const tol=1e-12*Math.max(1,Y,boundary),grazing=Math.abs(Y-boundary)<=tol,forward=Y>boundary+tol;
  const maxOrder=Math.max(0,Math.ceil(limit-1e-12*Math.max(1,limit))-1);
  return {V,j,Y,ratio:1/limit,maxOrder,forward,grazing,angle:forward?Math.asin(j/limit)*180/Math.PI:grazing?90:null};
}
export function diffractionOutput(s){
  return 'V = '+s.V.toFixed(0)+' V / Y = '+s.Y.toFixed(2)+' / '+s.j+' 次：'+(s.forward?s.angle.toFixed(2)+'°':s.grazing?'90°（格子面に平行・前方に含まない）':'回折方向なし')+' / 前方最大次数 = '+s.maxOrder;
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function diffractionGraphic(p,V,j){
  const s=diffractionState(p,V,j),x=195,y=145,R=100,ray=(angle)=>{const a=angle*Math.PI/180;return '<path data-diffraction-ray d="M'+x+' '+y+'L'+(x+R*Math.cos(a)).toFixed(3)+' '+(y-R*Math.sin(a)).toFixed(3)+'" stroke="#9b4d19" stroke-width="2.5" fill="none"/>';};
  const maxY=p.slope*(p.max+p.offset),X=v=>55+290*(v-p.min)/(p.max-p.min),Y=q=>400-115*q/maxY;
  return '<svg viewBox="0 0 400 450" role="img" aria-label="格子法線からの回折方向と電圧の直線グラフ。選択次数の境界を表示。">'
    +'<path d="M35 145H295" stroke="#64748b" stroke-dasharray="4 3"/><path d="M195 45A100 100 0 0 1 195 245" stroke="#bbc7cf" fill="none" stroke-dasharray="4 4"/><rect x="190" y="36" width="10" height="218" fill="#d5dee4" stroke="#435462"/><path d="M35 145H184L176 140M184 145L176 150" stroke="#195f99" stroke-width="2.5" fill="none"/>'
    +(s.forward?ray(s.angle)+ray(-s.angle):s.grazing?'<path data-diffraction-grazing d="M195 145V45M195 145V245" stroke="#9b4d19" stroke-dasharray="5 4" stroke-width="2"/>':'')
    +'<text x="38" y="130">入射</text><text x="195" y="27" text-anchor="middle">格子</text><text x="305" y="151">法線</text><text x="195" y="273" text-anchor="middle">'+(s.forward?'選択した±'+j+'次の方向':s.grazing?'90°：前方に含まない':'選択次数の方向なし')+'</text>'
    +'<path d="M55 282V400H355" stroke="#435462" fill="none" stroke-width="1.5"/><path d="M55 '+Y(p.slope*(p.min+p.offset))+'L345 '+Y(maxY)+'" stroke="#195f99" stroke-width="2.5" fill="none"/>'
    +(j*j<=maxY?'<path d="M55 '+Y(j*j)+'H345" stroke="#9b4d19" stroke-dasharray="4 3"/><text x="235" y="'+(Y(j*j)-4)+'" text-anchor="middle" fill="#9b4d19">j²</text>':'')
    +'<path d="M'+X(V)+' 282V400" stroke="#64748b" stroke-dasharray="3 3"/><circle data-diffraction-point cx="'+X(V)+'" cy="'+Y(s.Y)+'" r="4.5" fill="#195f99" stroke="white"/><text x="55" y="280">Y</text><text x="47" y="289" text-anchor="end">'+maxY.toFixed(0)+'</text><text x="47" y="405" text-anchor="end">0</text><text x="55" y="421" text-anchor="middle">'+p.min+'</text><text x="345" y="421" text-anchor="middle">'+p.max+'</text><text x="355" y="443" text-anchor="end">V (V)</text></svg>';
}
export function diffractionAnimation(a){
  const p=diffractionParams(a.params),j=p.orders[0];
  return '<section class="animation" data-animation-kind="electron-diffraction" data-animation="'+esc(JSON.stringify(p))+'" aria-label="電子波の回折角の解説アニメーション"><h4>電圧と回折方向</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-diffraction-graphic>'+diffractionGraphic(p,p.min,j)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>次数 <select data-order>'+p.orders.map(n=>'<option value="'+n+'">'+n+' 次</option>').join('')+'</select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">表示電圧 (V)<input data-time type="range" min="'+p.min+'" max="'+p.max+'" step="1" value="'+p.min+'"></label></div><output data-state aria-live="off">'+diffractionOutput(diffractionState(p,p.min,j))+'</output></section>';
}
