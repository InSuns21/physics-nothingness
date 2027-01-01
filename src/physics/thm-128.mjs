// Dimensionless impulses in units of 2mv. These are selected illustrative records, not a random simulation.
export function params(raw){
 const sequence=raw?.sequence;
 if(!Array.isArray(sequence)||sequence.length!==12||sequence.some(x=>![-1,0,1].includes(x)))throw new RangeError('THM-128 sequence');
 return {sequence:[...sequence]};
}
export function state(raw,k){
 const {sequence}=params(raw);
 if(!Number.isInteger(k)||k<0||k>sequence.length)throw new RangeError('THM-128 interval');
 const done=sequence.slice(0,k),sum=done.reduce((a,x)=>a+x,0),squares=done.reduce((a,x)=>a+x*x,0);
 return {k,sum,squares,mean:k?sum/k:0,meanSquare:k?squares/k:0,last:k?done[k-1]:0,done};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function output(p,k){
 const s=state(p,k);
 return k?'区間 '+k+' / 12　力積の和 '+s.sum+'　各力積の二乗和 '+s.squares+'　区間平均 '+s.mean.toFixed(2)+'　区間二乗平均 '+s.meanSquare.toFixed(2):'区間 0 / 12　記録なし';
}
export function graphic(p,k){
 const s=state(p,k);
 const color=s.last>0?'#195f99':'#a4521c';
 const hit=s.last===0?'':s.last>0?'<circle cx="157" cy="54" r="5" fill="'+color+'"/><path d="M164 54h24l-6-4m6 4-6 4" stroke="'+color+'" fill="none" stroke-width="2"/>':'<circle cx="243" cy="54" r="5" fill="'+color+'"/><path d="M236 54h-24l6-4m-6 4 6 4" stroke="'+color+'" fill="none" stroke-width="2"/>';
 const bars=Array.from({length:12},(_,i)=>{
  const x=48+i*27,v=s.done[i];
  if(v===undefined)return '<circle cx="'+x+'" cy="151" r="2" fill="#aebbc5"/>';
  if(v===0)return '<circle cx="'+x+'" cy="151" r="3" fill="#344658"/>';
  return '<path d="M'+x+' 151v'+(-v*29)+'" stroke="'+(v>0?'#195f99':'#a4521c')+'" stroke-width="5"/>';
 }).join('');
 return '<svg viewBox="0 0 400 200" role="img" aria-label="円板に衝突する分子と区間ごとの符号付き力積"><g fill="#344658" font-size="13"><ellipse cx="200" cy="54" rx="8" ry="34" fill="#c6d4de" stroke="#344658"/>'+hit+'<text x="200" y="13" text-anchor="middle">円板（固定）</text><text x="200" y="102" text-anchor="middle">'+(k?(s.last>0?'左から衝突':s.last<0?'右から衝突':'衝突なし'):'記録前')+'</text><path d="M35 116V182M35 151H362" fill="none" stroke="#344658"/><text x="28" y="126" text-anchor="end">+1</text><text x="28" y="155" text-anchor="end">0</text><text x="28" y="181" text-anchor="end">−1</text><text x="48" y="195" text-anchor="middle">1</text><text x="345" y="195" text-anchor="middle">12</text><text x="397" y="195" text-anchor="end">区間</text>'+bars+'</g></svg>';
}
export function render(a){
 const p=params(a.params);
 return '<section class="animation" data-animation-kind="thm-128" data-animation="'+esc(JSON.stringify(p))+'" aria-label="力積の記録"><h4>力積の記録</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-thm128-graphic>'+graphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">記録区間 <input data-time type="range" min="0" max="12" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(output(p,0))+'</output></section>';
}
