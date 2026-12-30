const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function recoilState(p,t,M=p.targets[0]){
  if(![p.m,p.u,t,M].every(Number.isFinite)||p.m<=0||p.u<=0||M<=0||t<0||t>1)throw Error('elastic recoil parameters');
  const v=(p.m-M)*p.u/(p.m+M),V=2*p.m*p.u/(p.m+M),after=t>=0.5,d=t-0.5;
  // Centers meet at a common contact point at t=0.5. Radii are schematic.
  const x1=164+140*d*(after?v/p.u:1),x2=190+140*Math.max(0,d)*V/p.u;
  const fraction=4*p.m*M/(p.m+M)**2;
  return {t,M,v,V,after,x1,x2,fraction};
}
export function recoilGraphic(s){
  return '<svg viewBox="0 0 360 126" role="img" aria-label="入射粒子と標的粒子の正面弾性衝突。青が入射粒子、茶が標的。"><path d="M20 64H340" stroke="#94a3b8" stroke-dasharray="4 4"/><path d="M176 31V94" stroke="#94a3b8" stroke-dasharray="3 3"/><circle data-incoming cx="'+s.x1+'" cy="64" r="12" fill="#c5d9e9" stroke="#334155"/><circle data-target cx="'+s.x2+'" cy="64" r="14" fill="#f2d7a5" stroke="#8f5f24"/><g fill="#334155" text-anchor="middle"><text x="72" y="17">青：入射粒子</text><text x="272" y="17">茶：標的</text><text x="176" y="112">'+(s.after?'衝突後':'衝突前')+'</text></g></svg>';
}
export function recoilOutput(s,p){
  return '標的質量 '+s.M+' m₀、'+(s.after?'衝突後':'衝突前')+'：入射粒子 '+(s.after?s.v:p.u).toExponential(1)+' m/s、標的 '+(s.after?s.V:0).toExponential(1)+' m/s、標的のエネルギー割合 '+(s.after?100*s.fraction:0).toFixed(0)+'%';
}
export function recoilAnimation(a){
  const p=a.params,s=recoilState(p,0);
  return '<section class="animation" data-animation-kind="elastic-recoil" data-animation="'+esc(JSON.stringify(p))+'"><p>'+esc(a.learningGoal)+'</p><figure data-recoil-graphic>'+recoilGraphic(s)+'</figure><div class="controls"><label>標的質量<select data-target-mass>'+p.targets.map(M=>'<option value="'+M+'">'+M+' m₀</option>').join('')+'</select></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">相対時刻<input data-time type="range" min="0" max="1" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(recoilOutput(s,p))+'</output><p class="caption">'+esc(a.caption)+'</p></section>';
}
