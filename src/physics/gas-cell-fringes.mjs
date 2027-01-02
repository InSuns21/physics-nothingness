// SI lengths; pressure in kPa; temperature in K. Signed phase is A minus B.
export function gasParams(p){
 const {lambda,d,a,L,p0,T0,N,duration}=p;
 if(![lambda,d,a,L,p0,T0,N,duration].every(v=>Number.isFinite(v)&&v>0)||!Number.isInteger(N))throw Error('invalid gas-cell parameters');
 return {...p};
}
export function gasState(p,pA,pB,TB=p.T0){
 if(![pA,pB,TB].every(Number.isFinite)||pA<0||pA>p.p0||pB<0||pB>1.2*p.p0+1e-9||TB<=0)throw Error('invalid gas-cell state');
 const cycles=p.N*(pA/p.p0-pB/p.p0*p.T0/TB);
 const spacing=p.L*p.lambda/p.a, shift=spacing*cycles;
 return {pA,pB,TB,cycles,spacing,shift,intensity:(1+Math.cos(2*Math.PI*cycles))/2};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const fixed=(x,k)=>Math.abs(x)<.5*10**(-k)?(0).toFixed(k):x.toFixed(k);
export function gasGraphic(p,s){
 const X=u=>220+u*42,Y=i=>200-65*i;
 const curve=Array.from({length:321},(_,i)=>{const u=-4+8*i/320;return (i?'L':'M')+X(u).toFixed(2)+' '+Y((1+Math.cos(2*Math.PI*(s.cycles-u)))/2).toFixed(2)}).join('');
 const bars=Array.from({length:161},(_,i)=>{const u=-4+8*i/160,b=Math.round(255*(1+Math.cos(2*Math.PI*(s.cycles-u)))/2);return '<rect x="'+(X(u)-1.05).toFixed(2)+'" y="90" width="2.1" height="22" fill="rgb('+b+','+b+','+b+')"/>'}).join('');
 return '<svg viewBox="0 0 440 244" role="img" aria-label="上下の気体容器の圧力、スクリーンの干渉縞、規格化した明るさのグラフ。横軸は縞間隔単位の位置。">'+
 '<rect x="65" y="10" width="135" height="32" rx="3" fill="#1965a3" fill-opacity="'+(.08+.65*s.pA/p.p0)+'" stroke="#536575"/><rect x="65" y="49" width="135" height="32" rx="3" fill="#a7651b" fill-opacity="'+(.08+.65*s.pB/(1.2*p.p0))+'" stroke="#536575"/>'+
 '<path d="M18 26H200L296 45M18 65H200L296 45" stroke="#536575" stroke-width="1.5" fill="none"/><path d="M200 5V22M200 30V61M200 69V86M296 8V82" stroke="#536575" stroke-width="3"/>'+
 '<text x="78" y="22" font-size="12">A '+fixed(s.pA,1)+' kPa</text><text x="78" y="61" font-size="12">B '+fixed(s.pB,1)+' kPa</text><text x="309" y="48" font-size="12">スクリーン</text>'+
 bars+'<path d="M52 90H388V112H52ZM220 86V204" stroke="#536575" stroke-dasharray="3 3" fill="none"/><path d="M52 132V200H388" fill="none" stroke="#536575"/>'+
 '<path d="'+curve+'" stroke="#1965a3" stroke-width="2" fill="none"/><circle data-gas-point cx="220" cy="'+Y(s.intensity).toFixed(2)+'" r="4.5" fill="#a7651b" stroke="white"/>'+
 '<text x="52" y="128" font-size="12">明るさ / 最大値</text><text x="42" y="140" font-size="12">1</text><text x="42" y="204" font-size="12">0</text>'+
 '<g text-anchor="middle" font-size="12"><text x="52" y="216">−4</text><text x="136" y="216">−2</text><text x="220" y="216">O</text><text x="304" y="216">2</text><text x="388" y="216">4</text></g><text x="388" y="238" text-anchor="end" font-size="12">位置（縞間隔単位）</text></svg>';
}
export function gasOutput(s){return '光路差 / 波長 = '+fixed(s.cycles,2)+'、元の明線の移動 = '+fixed(1000*s.shift,3)+' mm、Oの明るさ / 最大値 = '+fixed(s.intensity,3);}
export function gasAnimation(a){
 const p=gasParams(a.params),s=gasState(p,0,0);
 return '<section class="animation" data-animation-kind="gas-cell-fringes" data-animation="'+esc(JSON.stringify(p))+'" aria-label="気体セルの干渉縞"><h4>圧力と干渉縞</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-gas-graphic>'+gasGraphic(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label class="slider-label">Aの圧力 (kPa)<input data-time type="range" min="0" max="'+p.p0+'" step="0.01" value="0"></label><label class="slider-label">Bの圧力 (kPa)<input data-gas-b type="range" min="0" max="'+(1.2*p.p0)+'" step="0.01" value="0"></label><label>Bの温度 <select data-gas-t><option value="300">300 K</option><option value="330">330 K</option><option value="360">360 K</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button></div><output data-state aria-live="off">'+esc(gasOutput(s))+'</output></section>';
}
