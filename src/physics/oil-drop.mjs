// Terminal motion of a charged oil droplet in still air; positive vertical coordinate upwards.
export function oilParams(p){
  for(const k of ['m','V','rho','g','k','q','E','duration','gap'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
  const W=(p.m-p.rho*p.V)*p.g;
  if(W<=0||p.q*p.E<=W)throw new RangeError('weight or upward field');
  if(Math.max(...['up','down','zero'].map(mode=>Math.abs(oilState(p,mode,p.duration).z)))>=p.gap/2)throw new RangeError('plate clearance');
  return p;
}
export function oilState(p,mode,t){
  if(!['up','down','zero'].includes(mode)||!Number.isFinite(t)||t<0||t>p.duration)throw new RangeError('mode/time');
  const weight=p.m*p.g,buoyancy=p.rho*p.V*p.g,W=(p.m-p.rho*p.V)*p.g;
  const field=mode==='up'?p.E:mode==='down'?-p.E:W/p.q,electric=p.q*field,v=mode==='zero'?0:(electric-W)/p.k,z=v*t,drag=-p.k*v;
  return {t,mode,field,v,z,weight,buoyancy,electric,drag,W};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const fmt=n=>(Math.abs(n)<1e-12?0:n).toFixed(2);
export function oilOutput(s){return '時刻 = '+fmt(s.t)+' s / 速度 = '+fmt(s.v*1000)+' mm/s / 位置 = '+fmt(s.z*1000)+' mm / 電場 = '+fmt(s.field/1e5)+' × 10⁵ N/C';}
export function oilGraphic(p,s){
  const y=90-118*s.z/p.gap,force=s.mode==='zero'?'静止':s.mode==='up'?'上昇':'下降',field=s.field>0?'M40 124V53l-5 8m5-8 5 8':'M40 53V124l-5-8m5 8 5-8';
  return '<svg viewBox="0 0 360 180" role="img" aria-label="極板間の油滴の位置と電場の向き。中央を原点とする。"><rect x="20" y="26" width="310" height="6" fill="#cbd5e1" stroke="#334155"/><rect x="20" y="148" width="310" height="6" fill="#cbd5e1" stroke="#334155"/><path d="M70 90H282" stroke="#94a3b8" stroke-dasharray="4 4"/><path d="'+field+'" stroke="#24678b" fill="none" stroke-width="2"/><text x="50" y="46" fill="#24678b">電場</text><circle data-oil-drop cx="180" cy="'+y+'" r="5" fill="#d5a047" stroke="#825420"/><path d="M300 139V40l-4 7m4-7 4 7" stroke="#334155" fill="none"/><text x="310" y="45">正</text><text x="292" y="94" text-anchor="end">0</text><text x="180" y="173" text-anchor="middle">'+force+'（終端速度）</text></svg>';
}
export function oilAnimation(a){
  const p=oilParams(a.params),s=oilState(p,'up',0);
  return '<section class="animation" data-animation-kind="oil-drop" data-animation="'+esc(JSON.stringify(p))+'" aria-label="油滴の終端速度"><p>'+esc(a.learningGoal)+'</p><figure data-oil-graphic>'+oilGraphic(p,s)+'</figure><div class="controls"><label>電場 <select data-oil-mode><option value="up">正電場</option><option value="down">逆電場</option><option value="zero">静止条件</option></select></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="'+p.duration+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(oilOutput(s))+'</output><p class="caption">'+esc(a.caption)+'</p></section>';
}
