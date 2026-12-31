// SI units; x is inverse inductance (H^-1), zero means no coil.
export function em040Params(p){
 if(!['P','U','r','omega','C','maxX','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.maxX<4*p.omega**2*p.C)throw new RangeError('EM-040 parameters');
 return {...p};
}
export function em040State(p,x,mode=1){
 if(!Number.isFinite(x)||x<0||x>p.maxX||![1,2].includes(mode))throw new RangeError('EM-040 condition');
 const w=p.omega*mode,ir=p.P/p.U,ic=w*p.C*p.U,il=p.U*x/w,reactive=ic-il,I=Math.hypot(ir,reactive),loss=p.r*I**2;
 return {x,w,mode,ir,ic,il,reactive,I,loss,eff:p.P/(p.P+loss),optimal:w*w*p.C};
}
export function em040Wave(s,phase){
 const a=Math.SQRT2*s.ir*Math.sin(phase),b=Math.SQRT2*s.ic*Math.cos(phase),c=-Math.SQRT2*s.il*Math.cos(phase);
 return {r:a,c:b,l:c,total:a+b+c};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const fmt=(n,d=2)=>n.toFixed(d);
export function em040Output(s){
 return 'ω '+fmt(s.w,0)+' rad/s / 1/L '+fmt(s.x,0)+' H⁻¹ / 抵抗 '+fmt(s.ir)+' A / 容量 '+fmt(s.ic)+' A / コイル '+fmt(s.il)+' A / 線路 '+fmt(s.I)+' A / 線路損失 '+fmt(s.loss)+' W / 効率 '+fmt(s.eff*100,1)+'%';
}
export function em040Graphic(p,s){
 const max=Math.SQRT2*Math.max(s.ir,s.ic,s.il,s.I),X=i=>46+322*i/120,Y=v=>101-63*v/max;
 const colors=[['r','#195f99',''],['c','#38724e','5 3'],['l','#a64b21','2 3'],['total','#7038a0','']];
 const lines=colors.map(([key,color,dash])=>'<path d="'+Array.from({length:121},(_,i)=>(i?'L':'M')+X(i).toFixed(2)+' '+Y(em040Wave(s,2*Math.PI*i/120)[key]).toFixed(2)).join(' ')+'" stroke="'+color+'" stroke-width="'+(key==='total'?3:1.8)+'" stroke-dasharray="'+dash+'" fill="none"/>').join('');
 return '<svg viewBox="0 0 400 210" role="img" aria-label="抵抗、コンデンサー、コイル、線路電流の一周期の波形"><g fill="none" stroke="#334155"><path d="M46 24V168M46 101H368"/><path d="M126.5 30V164M207 30V164M287.5 30V164M368 30V164" stroke="#cbd5e1" stroke-dasharray="4 4"/></g>'+lines+'<g font-size="12" fill="#263746"><text x="8" y="16">i [A]</text><text x="39" y="42" text-anchor="end">'+fmt(max,1)+'</text><text x="39" y="105" text-anchor="end">0</text><text x="39" y="168" text-anchor="end">−'+fmt(max,1)+'</text><text x="46" y="181">0</text><text x="207" y="181" text-anchor="middle">π</text><text x="368" y="181" text-anchor="end">2π</text><text x="368" y="196" text-anchor="end">位相 ωt</text><text x="46" y="207" fill="#195f99">抵抗</text><text x="110" y="207" fill="#38724e">容量</text><text x="174" y="207" fill="#a64b21">コイル</text><text x="250" y="207" fill="#7038a0">線路（合計）</text></g></svg>';
}
export function em040Graph(p,s){
 const X=x=>52+314*x/p.maxX,lo=p.r*(p.P/p.U)**2,hi=Math.max(em040State(p,0,s.mode).loss,em040State(p,p.maxX,s.mode).loss)*1.05,Y=v=>144-114*v/hi;
 const path=Array.from({length:101},(_,i)=>{const x=p.maxX*i/100;return(i?'L':'M')+X(x).toFixed(2)+' '+Y(em040State(p,x,s.mode).loss).toFixed(2)}).join(' ');
 return '<svg viewBox="0 0 400 190" role="img" aria-label="逆インダクタンスに対する線路の発熱電力"><g fill="none" stroke="#334155"><path d="M52 24V144H366"/><path d="M52 '+Y(lo)+'H366" stroke="#94a3b8" stroke-dasharray="4 4"/><path d="'+path+'" stroke="#195f99" stroke-width="2.4"/></g><circle cx="'+X(s.optimal)+'" cy="'+Y(lo)+'" r="4" fill="#38724e"/><circle cx="'+X(s.x)+'" cy="'+Y(s.loss)+'" r="5" stroke="#a64b21" stroke-width="2" fill="white"/><g font-size="12" fill="#263746"><text x="6" y="15">発熱 [W]</text><text x="45" y="148" text-anchor="end">0</text><text x="45" y="'+(Y(lo)+4)+'" text-anchor="end">'+fmt(lo,1)+'</text><text x="52" y="160">0</text><text x="366" y="160" text-anchor="end">'+fmt(p.maxX,0)+'</text><text x="366" y="178" text-anchor="end">1/L [H⁻¹]</text><text x="65" y="17" fill="#38724e">最小：'+fmt(s.optimal,0)+' H⁻¹</text><text x="252" y="17" fill="#a64b21">現在の条件</text></g></svg>';
}
export function em040Animation(a){
 const p=em040Params(a.params),s=em040State(p,0);
 return '<section class="animation" data-animation-kind="em-040" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="交流送電の補償"><h4>枝電流の相殺と線路発熱</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-em040-graphic>'+em040Graphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">1/L [H⁻¹] <input data-time type="range" min="0" max="'+p.maxX+'" step="1" value="0"></label><label>角周波数 <select data-mode><option value="1">基準</option><option value="2">2倍</option></select></label><button data-optimal type="button">最小発熱</button></div><output data-state aria-live="off">'+esc(em040Output(s))+'</output><figure><div data-em040-graph>'+em040Graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
