export function layerParams(raw){
 const {p0,h,M,g,R,ratio,upperT}=raw;
 if(![p0,h,M,g,R,upperT].every(x=>Number.isFinite(x)&&x>0)||!Number.isFinite(ratio)||ratio<=0||ratio>=1)throw new RangeError('atmosphere parameters');
 const T=M*g*h*(1+ratio)/(2*R*(1-ratio)),alpha=t=>M*g*h/(2*R*t);
 if(alpha(upperT)>=1)throw new RangeError('layer too thick');
 return {...raw,T};
}
export function layerRows(p,cold=true){
 const out=[{z:0,p:p.p0,exact:p.p0,T:p.T,drop:0,rho:p.M*p.p0/(p.R*p.T)}];
 for(let i=1;i<=4;i++){
  const T=i===4&&cold?p.upperT:p.T,a=p.M*p.g*p.h/(2*p.R*T),prev=out[i-1],v=prev.p*(1-a)/(1+a);
  out.push({z:i*p.h,p:v,exact:prev.exact*Math.exp(-2*a),T,drop:prev.p-v,rho:p.M*v/(p.R*T)});
 }
 return out;
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function layerOutput(row){return '高度 '+row.z+' m / 気圧 '+(row.p/1000).toFixed(2)+' kPa / 層温度 '+row.T.toFixed(1)+' K / 密度 '+row.rho.toFixed(3)+' kg/m³ / 直前層の圧力差 '+(row.drop/1000).toFixed(2)+' kPa / 連続モデル '+(row.exact/1000).toFixed(2)+' kPa';}
export function layerGraphic(p,cold,index){
 const rows=layerRows(p,cold),r=rows[index],Y=i=>166-i*32,X=v=>208+160*v/p.p0;
 const s=(v,i)=>X(v).toFixed(2)+','+Y(i).toFixed(2);
 const exact=[];
 for(let i=1;i<=4;i++)for(let j=0;j<=12;j++){const u=j/12,T=rows[i].T;exact.push(s(rows[i-1].exact*Math.exp(-p.M*p.g*p.h*u/(p.R*T)),i-1+u));}
 const dots=rows.map((row,i)=>'<circle cx="'+X(row.p)+'" cy="'+Y(i)+'" r="'+(i===index?5:3)+'" fill="'+(i===index?'#a4521c':'#195f99')+'"/>').join('');
 const gauges=rows.map((row,i)=>'<circle cx="91" cy="'+Y(i)+'" r="7" fill="'+(i===index?'#f4c99d':'white')+'" stroke="#344658"/><path d="M91 '+Y(i)+'l3 -3" stroke="#344658"/><text x="105" y="'+(Y(i)+4)+'">'+(row.p/1000).toFixed(1)+'</text>').join('');
 const layers=rows.slice(1).map((row,i)=>'<rect x="58" y="'+Y(i+1)+'" width="100" height="32" fill="'+(i===3&&cold?'#dce8ed':'#e4f1fb')+'" stroke="#8295a5" stroke-width=".7"/><text x="63" y="'+(Y(i+1)+19)+'">'+row.T.toFixed(0)+' K</text>').join('');
 return '<svg viewBox="0 0 400 208" role="img" aria-label="高さごとの気圧計と気圧高度グラフ"><g font-size="12" fill="#344658">'+layers+'<path d="M45 166V26" stroke="#344658"/>'+rows.map((row,i)=>'<text x="41" y="'+(Y(i)+4)+'" text-anchor="end">'+row.z+'</text>').join('')+'<text x="38" y="18" text-anchor="middle">z (m)</text>'+gauges+'<text x="108" y="190" text-anchor="middle">気圧 (kPa)</text><path d="M208 28V166H380" fill="none" stroke="#344658"/><text x="205" y="182">0</text><text x="282" y="182" text-anchor="middle">'+(p.p0/2000).toFixed(0)+'</text><text x="368" y="182" text-anchor="middle">'+(p.p0/1000).toFixed(0)+'</text><text x="290" y="200" text-anchor="middle">気圧 (kPa)</text><text x="218" y="24">高さ</text><path d="M158 '+Y(index)+'H'+X(r.p)+'" stroke="#a4521c" stroke-dasharray="3 3"/><polyline points="'+rows.map((row,i)=>s(row.p,i)).join(' ')+'" fill="none" stroke="#195f99" stroke-width="2.5"/><polyline points="'+exact.join(' ')+'" fill="none" stroke="#a4521c" stroke-width="1.5" stroke-dasharray="4 3"/>'+dots+'</g></svg>';
}
export function layerAnimation(a){
 const p=layerParams(a.params);
 return '<section class="animation" data-animation-kind="atmosphere-layers" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="大気の層と気圧の比較"><h4>観測点の高さと気圧</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-layer-graphic>'+layerGraphic(p,true,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>第4層 <select data-layer-choice><option value="cold">260 K</option><option value="same">下の層と同温</option></select></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">観測点 <input type="range" min="0" max="4" value="0" step="1" data-time></label></div><output data-state aria-live="off">'+esc(layerOutput(layerRows(p,true)[0]))+'</output></section>';
}
