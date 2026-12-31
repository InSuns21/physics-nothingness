// All lengths except wavelength and spacing are in mm.
export function immersedParams(p){
  if(!['spacing','n','D','H','sinI','minWavelength','maxWavelength','halfWidth'].every(k=>Number.isFinite(p[k]))||!(p.spacing>0&&p.n>1&&p.D>0&&p.H>0&&Math.abs(p.sinI)<1&&p.minWavelength>0&&p.maxWavelength>p.minWavelength&&p.spacing/p.minWavelength<100&&p.halfWidth>0))throw new RangeError('immersed grating params');
  return p;
}
export function immersedState(p,w){
  immersedParams(p);
  if(!Number.isFinite(w)||w<p.minWavelength||w>p.maxWavelength)throw new RangeError('wavelength');
  const k=w/p.spacing,spots=[];
  for(let m=Math.floor((-1-p.sinI)/k);m<=Math.ceil((1-p.sinI)/k);m++){
    const s=p.sinI+m*k;
    if(Math.abs(s)>=1-1e-12)continue;
    const correction=p.D*s/Math.sqrt(p.n*p.n-s*s),x=p.H*s/Math.sqrt(1-s*s)+correction;
    spots.push({m,s,x,correction,visible:Math.abs(x)<=p.halfWidth});
  }
  return spots;
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function immersedGraphic(p,w){
  const spots=immersedState(p,w),X=x=>220+175*x/p.halfWidth;
  let body='';
  for(const v of spots.filter(v=>v.visible)){
    const x=X(v.x);
    body+='<rect x="'+(x-1.5)+'" y="49" width="3" height="27" fill="#b73535" data-order="'+v.m+'"/><text x="'+x+'" y="40" text-anchor="middle">'+v.m+'</text>';
  }
  return '<svg viewBox="0 0 440 155" role="img" aria-label="スクリーン上の回折輝点。数値は次数。"><rect x="45" y="49" width="350" height="27" rx="2" fill="#eef2f5" stroke="#435462"/>'+body+'<path d="M45 96H395M45 91V101M220 91V101M395 91V101" fill="none" stroke="#435462"/><g text-anchor="middle"><text x="45" y="119">−'+p.halfWidth+'</text><text x="220" y="119">0</text><text x="395" y="119">'+p.halfWidth+'</text><text x="220" y="143">位置 x (mm)</text></g></svg>';
}
export function immersedOutput(p,w){
  const a=immersedState(p,w);
  return w+' nm / 空気中 '+a.length+' 方向 / 図内 '+a.filter(x=>x.visible).length+' か所';
}
export function immersedAnimation(a){
  const p=immersedParams(a.params),w=p.maxWavelength;
  return '<section class="animation" data-animation-kind="immersed-reflection-grating" data-animation="'+esc(JSON.stringify(p))+'" aria-label="反射格子の波長と回折位置"><h4>波長を変えたときの輝点</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-immersed-graphic>'+immersedGraphic(p,w)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">波長 (nm) <input data-time type="range" min="'+p.minWavelength+'" max="'+p.maxWavelength+'" step="1" value="'+w+'"></label></div><output data-state aria-live="off">'+immersedOutput(p,w)+'</output></section>';
}
