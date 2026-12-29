// R in m, gap and wavelength in μm, radius in mm.
// r² [mm²] = R [m] * (mλ - 2h) [μm].
export function ringParams(p){
  const {curvature,wavelengths,radius,initialGap,maxGap}=p;
  if(![curvature,radius,initialGap,maxGap].every(Number.isFinite)||!(curvature>0&&radius>0&&initialGap>=0&&maxGap>=initialGap)||!Array.isArray(wavelengths)||wavelengths.length!==2||!wavelengths.every(w=>Number.isFinite(w)&&w>0)||Math.max(...wavelengths)/Math.min(...wavelengths)>10||radius**2/(curvature*Math.min(...wavelengths))>100)throw new RangeError('ring params');
  return p;
}
export function ringState(p,gap=p.initialGap){
  ringParams(p);
  if(!Number.isFinite(gap)||gap<0||gap>p.maxGap)throw new RangeError('ring gap');
  const byWave=p.wavelengths.map(w=>{
    const q=2*gap/w,first=Math.max(0,Math.ceil(q-1e-9)),last=Math.floor((2*gap+p.radius**2/p.curvature)/w+1e-9);
    const all=Array.from({length:Math.max(0,last-first+1)},(_,i)=>{
      const order=first+i,r2=p.curvature*(order*w-2*gap);
      return {order,r2:Math.max(0,r2),r:Math.sqrt(Math.max(0,r2))};
    });
    return {center:all.some(x=>x.r2<1e-9),rings:all.filter(x=>x.r2>=1e-9)};
  });
  const shared=byWave[0].rings.filter(x=>byWave[1].rings.some(y=>Math.abs(x.r2-y.r2)<1e-8));
  return {byWave,shared};
}
export function ringOutput(p,gap){
  const {byWave,shared}=ringState(p,gap);
  return '隙間 '+gap.toFixed(3)+' μm / A '+byWave[0].rings.length+' 本（中心'+(byWave[0].center?'暗':'非暗環')+'） / B '+byWave[1].rings.length+' 本（中心'+(byWave[1].center?'暗':'非暗環')+'） / 共通環 '+(shared.length?shared.map(x=>x.r.toFixed(2)+' mm').join('、'):'なし');
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function ringGraphic(p,gap){
  const {byWave,shared}=ringState(p,gap),scale=80/p.radius;
  const panels=byWave.map((s,i)=>{
    const x=110+220*i,y=120;
    return '<text x="'+x+'" y="21" text-anchor="middle">光'+(i?'B':'A')+' ('+Math.round(p.wavelengths[i]*1000)+' nm)</text><circle cx="'+x+'" cy="'+y+'" r="80" fill="#f1f4f6" stroke="#768591" stroke-dasharray="4 4"/>'+
    s.rings.map(o=>'<circle data-ring-wave="'+i+'" data-dark-order="'+o.order+'" cx="'+x+'" cy="'+y+'" r="'+(o.r*scale).toFixed(4)+'" fill="none" stroke="#344652" stroke-width="2"/>').join('')+
    shared.map(o=>'<circle data-shared-wave="'+i+'" cx="'+x+'" cy="'+y+'" r="'+(o.r*scale).toFixed(4)+'" fill="none" stroke="#a4521c" stroke-width="3" stroke-dasharray="5 4"/>').join('')+
    (s.center?'<circle data-dark-center="'+i+'" cx="'+x+'" cy="'+y+'" r="3" fill="#344652"/>':'<path d="M'+(x-3)+' '+y+'h6m-3 -3v6" stroke="#768591" stroke-width="1"/>')+
    '<path d="M'+x+' 219h80m-80 -5v10m80 -10v10" fill="none" stroke="#435462"/><text x="'+(x+40)+'" y="241" text-anchor="middle">'+p.radius.toFixed(2)+' mm</text>';
  }).join('');
  return '<svg viewBox="0 0 440 270" role="img" aria-label="同じ尺度で描いた光Aと光Bの暗環。共通の暗環は破線で強調。観察範囲の外周は細い破線。">'+panels+'<path d="M35 256h22" stroke="#a4521c" stroke-width="3" stroke-dasharray="5 4"/><text x="65" y="261">共通環</text><path d="M241 256h22" stroke="#768591" stroke-dasharray="4 4"/><text x="271" y="261">観察範囲</text></svg>';
}
export function ringAnimation(a){
  const p=ringParams(a.params);
  return '<section class="animation" data-animation-kind="newton-rings" data-animation="'+esc(JSON.stringify(p))+'" aria-label="ニュートンリングの解説アニメーション"><h4>中心の隙間と暗環の移動</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-ring-graphic>'+ringGraphic(p,p.initialGap)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">中心の隙間 (μm) <input data-time type="range" min="'+p.initialGap+'" max="'+p.maxGap+'" step="0.005" value="'+p.initialGap+'"></label></div><output data-state aria-live="off">'+esc(ringOutput(p,p.initialGap))+'</output></section>';
}
