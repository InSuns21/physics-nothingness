// Lengths in m; grating period and wavelengths in nm.
export function gratingParams(p){
  const {spacing,wavelengths,halfWidth,minDistance,maxDistance}=p;
  if(![spacing,halfWidth,minDistance,maxDistance].every(Number.isFinite)||!(spacing>0&&halfWidth>0&&minDistance>0&&maxDistance>minDistance)||!Array.isArray(wavelengths)||wavelengths.length!==2||wavelengths.some(w=>!Number.isFinite(w)||w<=0||spacing/w>100)||wavelengths[0]>=wavelengths[1])throw new RangeError('grating params');
  return p;
}
export function gratingState(p,L){
  gratingParams(p);
  if(!Number.isFinite(L)||L<p.minDistance||L>p.maxDistance)throw new RangeError('screen distance');
  const byColor=p.wavelengths.map(w=>{
    const limit=Math.ceil(p.spacing/w)-1,spots=[];
    for(let m=-limit;m<=limit;m++){
      const q=m*w/p.spacing,x=L*q/Math.sqrt(1-q*q);
      if(Math.abs(x)<=p.halfWidth+1e-10)spots.push({m,x:Math.max(-p.halfWidth,Math.min(p.halfWidth,x)),q});
    }
    return spots;
  });
  const combined=[];
  byColor.forEach((row,i)=>row.forEach(spot=>{
    const old=combined.find(v=>Math.abs(v.q-spot.q)<1e-12);
    if(old)old.colors.push(i);else combined.push({...spot,colors:[i]});
  }));
  return {byColor,combined:combined.sort((a,b)=>a.x-b.x)};
}
export function gratingOutput(p,L){
  const s=gratingState(p,L);
  return 'L = '+L.toFixed(3)+' m / A '+s.byColor[0].length+' か所 / B '+s.byColor[1].length+' か所 / 同時 '+s.combined.length+' か所';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function gratingGraphic(p,L){
  const s=gratingState(p,L),X=x=>220+170*x/p.halfWidth;
  const rows=[['A（'+p.wavelengths[0]+' nm）',s.byColor[0].map(v=>({...v,colors:[0]}))],['B（'+p.wavelengths[1]+' nm）',s.byColor[1].map(v=>({...v,colors:[1]}))],['同時照射',s.combined]];
  let body='';
  for(let i=0;i<rows.length;i++){
    const [label,spots]=rows[i],y=62+78*i;
    body+='<text x="50" y="'+(y-19)+'">'+label+'</text><rect x="50" y="'+(y-10)+'" width="340" height="20" fill="#eef2f5" stroke="#435462"/>';
    for(const spot of spots){
      const x=X(spot.x),mixed=spot.colors.length===2,color=spot.colors[0]===0?'#7953ae':'#b25a13';
      body+='<path d="M'+x+' '+(y-8)+'V'+(y+8)+'" stroke="'+color+'" stroke-width="3"'+(i===2?' data-mixed="'+mixed+'"':'')+'/>';
      if(mixed)body+='<circle cx="'+x+'" cy="'+y+'" r="5" fill="#fff" stroke="#435462" stroke-width="1.8"/>';
    }
  }
  return '<svg viewBox="0 0 440 294" role="img" aria-label="同一スクリーン上のA、B、同時照射の明線位置。丸は二色が重なる位置。">'+body+'<path d="M50 249H390M50 245V254M220 245V254M390 245V254" fill="none" stroke="#435462"/><g text-anchor="middle"><text x="50" y="271">−'+p.halfWidth.toFixed(1)+'</text><text x="220" y="271">0</text><text x="390" y="271">'+p.halfWidth.toFixed(1)+'</text><text x="220" y="290">位置 x (m)</text></g><circle cx="57" cy="18" r="5" fill="#fff" stroke="#435462" stroke-width="1.8"/><text x="69" y="23">二色の重なり</text></svg>';
}
export function gratingAnimation(a){
  const p=gratingParams(a.params),L=p.maxDistance;
  return '<section class="animation" data-animation-kind="grating-screen" data-animation="'+esc(JSON.stringify(p))+'" aria-label="回折格子と有限スクリーンの解説アニメーション"><h4>スクリーンを近づけたときの明線</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-grating-graphic>'+gratingGraphic(p,L)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">格子からの距離 (m) <input data-time type="range" min="'+p.minDistance+'" max="'+p.maxDistance+'" step="0.001" value="'+L+'"></label></div><output data-state aria-live="off">'+gratingOutput(p,L)+'</output></section>';
}
