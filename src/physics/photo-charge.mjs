export function photoChargeParams(raw){
 const {capacitancePF,strong,weak}=raw;
 if(!Number.isFinite(capacitancePF)||capacitancePF<=0||![strong,weak].every(a=>Array.isArray(a)&&a.length===8&&a[0]===0&&a.every((v,i)=>Number.isFinite(v)&&v>=0&&(i===0||v>=a[i-1]))&&a.at(-1)===a.at(-2))||strong.at(-1)!==weak.at(-1))throw new RangeError('photo charge measurement series');
 return {capacitancePF,strong,weak};
}
export function photoChargeState(raw,n){
 const p=photoChargeParams(raw);
 if(!Number.isInteger(n)||n<0||n>=p.strong.length)throw new RangeError('measurement index');
 const vs=p.strong.at(-1)/p.capacitancePF;
 return ['strong','weak'].map(mode=>{const q=p[mode][n],v=q/p.capacitancePF;return {mode,q,v,remaining:Math.max(0,vs-v),saturated:q===p[mode].at(-1)};});
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function photoChargeGraphic(raw,n){
 const p=photoChargeParams(raw),rows=photoChargeState(p,n);
 const tracks=rows.map((s,i)=>{
  const y=25+i*98,frac=s.q/p.strong.at(-1),label=i?'弱い光':'強い光';
  return '<text x="14" y="'+y+'" font-weight="bold">'+label+'　'+s.q+' pC / '+s.v.toFixed(2)+' V</text><rect x="28" y="'+(y+11)+'" width="344" height="35" rx="8" fill="#f4f8fb" stroke="#344658"/><path d="M80 '+(y+15)+'V'+(y+42)+'M320 '+(y+15)+'V'+(y+42)+'" stroke="#344658" stroke-width="5"/><path d="M95 '+(y+28)+'H'+(s.saturated?180:305)+'" stroke="#195f99" stroke-width="2" stroke-dasharray="4 3"/><circle cx="'+(s.saturated?180:305)+'" cy="'+(y+28)+'" r="4" fill="#195f99"/><text x="200" y="'+(y+68)+'" text-anchor="middle">'+(s.saturated?'最大エネルギーでも停止':'到達時の最大エネルギー '+s.remaining.toFixed(2)+' eV')+'</text><rect x="28" y="'+(y+76)+'" width="344" height="6" fill="#e8edf1"/><rect x="28" y="'+(y+76)+'" width="'+(344*frac)+'" height="6" fill="'+(i?'#a4521c':'#195f99')+'"/>';
 }).join('');
 return '<svg viewBox="0 0 400 215" role="img" aria-label="同一照射回数の強弱の蓄積電荷と光電子到達の比較"><g font-size="13" fill="#344658">'+tracks+'</g></svg>';
}
export function photoChargeOutput(p,n){return '照射 '+n+' 回 / '+photoChargeState(p,n).map(s=>(s.mode==='strong'?'強':'弱')+'：'+s.q+' pC、'+s.v.toFixed(2)+' V、'+(s.saturated?'飽和':'未飽和')).join(' / ');}
export function photoChargeAnimation(a){
 const p=photoChargeParams(a.params);
 return '<section class="animation" data-animation-kind="photo-charge" data-animation="'+esc(JSON.stringify(p))+'" aria-label="光電荷の離散測定"><h4>光を当てる回数と蓄積電荷</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-photo-charge-graphic>'+photoChargeGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">照射回数 <input data-time type="range" min="0" max="7" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(photoChargeOutput(p,0))+'</output></section>';
}
