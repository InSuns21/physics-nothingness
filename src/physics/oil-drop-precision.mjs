export function precisionParams(p){
  if(![p.w,p.a,p.h,p.duration].every(x=>Number.isFinite(x)&&x>0)||!Array.isArray(p.voltages)||p.voltages.length<2||p.voltages[0]!==0||p.voltages.some(U=>!Number.isFinite(U)||U<0))throw new RangeError('oil drop precision params');
  if(p.voltages.some(U=>Math.abs(p.a*U-p.w)*p.duration>=p.h/2))throw new RangeError('plate clearance');
  return p;
}
export function precisionState(p,U,t){
  if(!p.voltages.includes(U)||!Number.isFinite(t)||t<0||t>p.duration)throw new RangeError('voltage/time');
  const v=p.a*U-p.w;
  return {U,t,v,z:v*t};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function precisionOutput(s){return '電圧 = '+s.U+' V / 速度 = '+(s.v*1000).toFixed(3)+' mm/s / 位置 = '+(s.z*1000).toFixed(3)+' mm';}
export function precisionGraphic(p,s){
  const y=90-120*s.z/p.h;
  return '<svg viewBox="0 0 340 180" role="img" aria-label="電圧選択に対応する極板間の油滴の位置"><rect x="25" y="24" width="290" height="6" fill="#b9c8d2" stroke="#334155"/><rect x="25" y="150" width="290" height="6" fill="#b9c8d2" stroke="#334155"/><path d="M45 90H295" stroke="#94a3b8" stroke-dasharray="4 4"/><circle data-precision-drop cx="170" cy="'+y+'" r="5" fill="#d5a047" stroke="#825420"/><text x="170" y="16" text-anchor="middle">上電極</text><text x="170" y="173" text-anchor="middle">下電極</text><text x="49" y="84">中央</text><text x="290" y="47" text-anchor="end">'+(s.U===0?'電圧ゼロ':'電圧印加')+'</text></svg>';
}
export function precisionAnimation(a){
  const p=precisionParams(a.params),s=precisionState(p,0,0);
  return '<section class="animation" data-animation-kind="oil-drop-precision" data-animation="'+esc(JSON.stringify(p))+'" aria-label="油滴の終端速度比較"><p>'+esc(a.learningGoal)+'</p><figure data-precision-graphic>'+precisionGraphic(p,s)+'</figure><div class="controls"><label>電圧 <select data-precision-voltage>'+p.voltages.map(U=>'<option value="'+U+'">'+U+' V</option>').join('')+'</select></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="'+p.duration+'" step="0.1" value="0"></label></div><output data-state aria-live="off">'+esc(precisionOutput(s))+'</output><p class="caption">'+esc(a.caption)+'</p></section>';
}
