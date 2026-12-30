export function meanFreeParams(raw){
 const {lambda0,v0}=raw;
 if(![lambda0,v0].every(x=>Number.isFinite(x)&&x>0))throw new RangeError('mean free path parameters');
 return {lambda0,v0};
}
export function meanFreeRows(raw,t=0){
 const {lambda0,v0}=meanFreeParams(raw);
 if(!Number.isFinite(t)||t<0||t>4)throw new RangeError('normalized time');
 return [{name:'A',l:1,v:1},{name:'B',l:.5,v:1},{name:'C',l:1,v:2}].map(({name,l,v})=>{
  const count=t*v/l,completed=Math.floor(count+1e-10);
  return {name,lambda:lambda0*l,speed:v0*v,frequency:v0*v/(lambda0*l),l,v,count,completed};
 });
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function meanFreeGraphic(p,t){
 const rows=meanFreeRows(p,t);
 const points=(r,y,n)=>[40+35.2*r.l*n,y-26.4*r.l*(n%2?1:0)];
 const tracks=rows.map((r,i)=>{
  const y=65+i*57, vertices=Array.from({length:r.completed+1},(_,n)=>points(r,y,n));
  const a=points(r,y,r.completed),b=points(r,y,r.completed+1),f=Math.max(0,r.count-r.completed),pos=[a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1])];
  return '<text x="12" y="'+(y+4)+'" font-weight="bold">'+r.name+'</text><path d="M40 '+y+'H365" stroke="#cbd6de" stroke-dasharray="3 5"/><polyline points="'+[...vertices,pos].map(p=>p.join(',')).join(' ')+'" fill="none" stroke="#195f99" stroke-width="2.4"/>'+vertices.slice(1).map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="2.8" fill="#a4521c"/>').join('')+'<circle cx="'+pos[0]+'" cy="'+pos[1]+'" r="4" fill="#195f99"/><text x="385" y="'+(y+4)+'" text-anchor="end">'+r.completed+'回</text>';
 }).join('');
 return '<svg viewBox="0 0 400 211" role="img" aria-label="同一時間の三つの代表分子軌道と衝突数"><g font-size="13" fill="#344658"><text x="40" y="16">基準時間の '+t.toFixed(1)+' 倍</text><text x="385" y="16" text-anchor="end">衝突数</text>'+tracks+'<path d="M40 194h44" stroke="#344658" stroke-width="2"/><path d="M40 190v8m44-8v8" stroke="#344658"/><text x="91" y="198">基準の平均自由行程</text></g></svg>';
}
export function meanFreeOutput(p,t){
 const rows=meanFreeRows(p,t);
 return '経過 '+t.toFixed(1)+' × 基準時間 / '+rows.map(r=>r.name+'：'+r.completed+'回、λ/λ₀='+r.l+'、v/v₀='+r.v+'、f/f₀='+r.v/r.l).join(' / ');
}
export function meanFreeAnimation(a){
 const p=meanFreeParams(a.params);
 return '<section class="animation" data-animation-kind="mean-free-path" data-animation="'+esc(JSON.stringify(p))+'" aria-label="平均自由行程と衝突の比較"><h4>同じ時間に進む距離と衝突</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-mean-free-graphic>'+meanFreeGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">基準時間の倍数 <input data-time type="range" min="0" max="4" step="0.1" value="0"></label></div><output data-state aria-live="off">'+esc(meanFreeOutput(p,0))+'</output></section>';
}
