// Fixed-count identical ideal cells, steady DC; state index is not physical time.
export function cellParams(p){
  if(!Number.isSafeInteger(p.N)||p.N<1||!['E','r','R','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0))throw new RangeError('cell parameters');
  if(!Array.isArray(p.counts)||!p.counts.length||new Set(p.counts).size!==p.counts.length||p.counts.some(n=>!Number.isSafeInteger(n)||n<1||p.N%n!==0))throw new RangeError('counts must divide N');
  return p;
}
export function cellState(p,n){
  if(!Number.isSafeInteger(n)||n<1||p.N%n!==0)throw new RangeError('n must divide N');
  const m=p.N/n,Z=n*p.r/m,I=n*p.E/(p.R+Z),V=p.R*I,P=V*I,Pi=Z*I**2,Ps=n*p.E*I,x=Z/p.R;
  return {n,m,Z,I,V,P,Pi,Ps,x,y:P/(p.N*p.E**2/(4*p.r)),eta:P/Ps};
}
export function cellOutput(s){return '直列 '+s.n+' 個 / 並列 '+s.m+' 本 / I = '+s.I.toFixed(2)+' A / V = '+s.V.toFixed(1)+' V / 負荷 '+s.P.toFixed(1)+' W / 内部 '+s.Pi.toFixed(1)+' W / 効率 '+(100*s.eta).toFixed(1)+'%';}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function cellGraphic(s){
 const nx=s.n===1200?3:s.n===2400?6:12,ny=s.m===40?4:s.m===20?2:1;
 const w=216/nx,h=84/ny;
 let cells='';
 for(let j=0;j<ny;j++){
  const y=44+(j+.5)*h;
  cells+='<path d="M40 '+y+'H288"/>';
  for(let i=0;i<nx;i++){const x=54+i*w;cells+='<rect x="'+x+'" y="'+(y-7)+'" width="'+(w-5)+'" height="14" rx="2" fill="#d9e8f3"/>';}
 }
 return '<svg viewBox="-16 -16 396 201" role="img" aria-label="直列 '+s.n+' 個、並列 '+s.m+' 本の模式図。頭尾の端子間に外部抵抗。"><g stroke="#344658" fill="none" stroke-width="1.6"><path d="M40 44V143H143M185 143H288V44M40 44V128M288 44V128"/>'+cells+'<rect x="143" y="133" width="42" height="20" fill="#fff"/></g><g font-size="13" fill="#263746" text-anchor="middle" style="paint-order:stroke;stroke:white;stroke-width:2px"><text x="40" y="24">尾側 −</text><text x="288" y="24">頭側 ＋</text><text x="164" y="147">R</text><text x="164" y="169">直列 '+s.n+' 個・並列 '+s.m+' 本</text></g></svg>';
}
export function cellGraph(s){
 const X=x=>45+74*x,Y=y=>175-135*y;
 const d=Array.from({length:161},(_,i)=>{const x=i/40;return (i?'L':'M')+X(x).toFixed(2)+' '+Y(4*x/(1+x)**2).toFixed(2)}).join(' ');
 return '<svg viewBox="0 0 380 255" role="img" aria-label="規格化負荷電力と供給電力の配分"><g fill="none" stroke="#344658" stroke-width="1.5"><path d="M45 25V175H352"/><path d="M45 40H119V175" stroke="#9caab5" stroke-dasharray="4 4"/><path d="'+d+'" stroke="#236b99" stroke-width="2.5"/></g><circle data-cell-point cx="'+X(s.x)+'" cy="'+Y(s.y)+'" r="5" fill="#a64b21" stroke="white"/><g fill="#263746" font-size="13"><text x="8" y="18">P/P₀</text><text x="38" y="179" text-anchor="end">0</text><text x="38" y="44" text-anchor="end">1</text><text x="119" y="193" text-anchor="middle">1</text><text x="341" y="193" text-anchor="middle">4</text><text x="351" y="210">x</text></g><rect x="45" y="218" width="296" height="14" fill="#aab6c1"/><rect x="45" y="218" width="'+296*s.eta+'" height="14" fill="#a64b21"/><g fill="#263746" font-size="13"><text x="45" y="249">負荷 '+(100*s.eta).toFixed(0)+'%</text><text x="341" y="249" text-anchor="end">内部 '+(100*(1-s.eta)).toFixed(0)+'%</text></g></svg>';
}
export function cellAnimation(a){
 const p=cellParams(a.params),s=cellState(p,p.counts[0]);
 return '<section class="animation" data-animation-kind="cell-array" data-animation="'+esc(JSON.stringify(p))+'" aria-label="発電細胞の配置比較"><h4>直列数と並列数を切り替える</h4><figure><div data-cell-graphic>'+cellGraphic(s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">配置 <input data-time type="range" min="0" max="'+(p.counts.length-1)+'" step="1" value="0" aria-valuetext="'+s.n+' 個直列"></label></div><output data-state aria-live="off">'+esc(cellOutput(s))+'</output><figure><div data-cell-graph>'+cellGraph(s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><p>'+esc(a.learningGoal)+'</p></section>';
}
