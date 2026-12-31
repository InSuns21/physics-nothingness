// All delays are measured in periods, x = sin(elevation).
export function angleParams(p){
 for(const k of ['shortRatio','longRatio','alternateRatio','step','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(!(p.shortRatio<1&&p.longRatio>1&&p.alternateRatio>p.longRatio&&p.step<1&&Math.abs(1/p.step-Math.round(1/p.step))<1e-9&&Number.isInteger(p.maxTick)&&p.maxTick>0))throw new RangeError('angle parameters');
 return p;
}
export function residue(ratio,x){const y=ratio*x;const n=Math.round(y);return Math.abs(y-n)<1e-10?0:y-Math.floor(y);}
export function display(ratio,x,step){return Math.floor(residue(ratio,x)/step+1e-10)*step;}
export function intervals(ratio,r,step){const a=[];for(let n=0;n<=Math.floor(ratio);n++){const lo=(n+r)/ratio,hi=(n+r+step)/ratio;if(lo<=1)a.push([lo,Math.min(1,hi)]);}return a;}
export function angleState(p,tick,ratio){angleParams(p);if(!Number.isInteger(tick)||tick<0||tick>p.maxTick||![p.longRatio,p.alternateRatio].includes(ratio))throw new RangeError('angle state');const x=tick/p.maxTick;return {x,ratio,theta:Math.asin(x)*180/Math.PI,short:residue(p.shortRatio,x),long:residue(ratio,x),shortDisplay:display(p.shortRatio,x,p.step),longDisplay:display(ratio,x,p.step)};}
export function angleOutput(s){return 'sin θ = '+s.x.toFixed(4)+' / θ = '+s.theta.toFixed(1)+'° / C: '+s.shortDisplay.toFixed(2)+' T / B: '+s.longDisplay.toFixed(2)+' T';}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function angleGraphic(p,s){
 const x0=54,w=322,h=74,rows=[{ratio:p.shortRatio,value:s.short,shown:s.shortDisplay,base:111,name:'A–C',color:'#256b93'},{ratio:s.ratio,value:s.long,shown:s.longDisplay,base:228,name:'A–B',color:'#a33c27'}];
 const cx=x0+w*s.x;
 const panel=({ratio,value,shown,base,name,color})=>{
  const seg=[];for(let n=0;n<ratio;n++){const a=n/ratio,b=Math.min(1,(n+1)/ratio),by=base-h*(ratio*b-n);seg.push('<path d="M'+(x0+w*a)+' '+base+'L'+(x0+w*b)+' '+by+'" stroke="'+color+'" stroke-width="1.7" fill="none"/>');if(n+1<=ratio)seg.push('<circle cx="'+(x0+w*b)+'" cy="'+(base-h)+'" r="2" fill="white" stroke="'+color+'"/>');}
  return '<text x="13" y="'+(base-h-12)+'">'+name+'</text><path d="M'+x0+' '+(base-h-5)+'V'+base+'H'+(x0+w)+'" fill="none" stroke="#334155"/><text x="39" y="'+(base-h+4)+'" text-anchor="end">1</text><text x="39" y="'+(base+4)+'" text-anchor="end">0</text>'+seg.join('')+'<path d="M'+cx+' '+(base-h)+'V'+base+'" stroke="#666" stroke-dasharray="3 3"/><circle cx="'+cx+'" cy="'+(base-h*value)+'" r="3.5" fill="'+color+'"/><path d="M'+x0+' '+(base-h*shown)+'H'+(x0+w)+'" stroke="'+color+'" stroke-dasharray="2 5"/>';
 };
 return '<svg viewBox="0 0 400 260" role="img" aria-label="短い基線と長い基線の周期内時間差を仰角の正弦に対して比較"><g font-size="13" fill="#263746">'+rows.map(panel).join('')+'<text x="54" y="247" text-anchor="middle">0</text><text x="376" y="247" text-anchor="middle">1</text><text x="215" y="247" text-anchor="middle">sin <tspan class="svg-math-label" font-family="Times New Roman, Liberation Serif, serif" font-style="italic">θ</tspan></text><text x="380" y="16" text-anchor="end">周期内時間差 / 周期</text></g></svg>';
}
export function angleAnimation(a){const p=angleParams(a.params),s=angleState(p,0,p.longRatio);return '<section class="animation" data-animation-kind="arrival-angle" data-animation="'+esc(JSON.stringify(p))+'"><h4>二つの時間差の比較</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-angle-graphic>'+angleGraphic(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>初期値</button><label>長い間隔 <select data-angle-ratio><option value="'+p.longRatio+'">'+p.longRatio+' λ</option><option value="'+p.alternateRatio+'">'+p.alternateRatio+' λ</option></select></label><label class="slider-label">仰角の正弦 <input type="range" data-time min="0" max="'+p.maxTick+'" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(angleOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';}
