// EM-269: exact ideal five-plate motion in SI units.
export function plateParams(p){
 if(!['m','k','l','e','Q','A','duration'].every(key=>Number.isFinite(p[key])&&p[key]>0)||p.A>=p.l)throw new RangeError('invalid five-plate parameters');
 const K=p.k-p.Q*p.Q/(p.e*p.l);
 if(!(K>0))throw new RangeError('stable five-plate system required');
 return {...p,K};
}
export function voltage(p,q,x){return (4*p.l*q-2*p.Q*x)/p.e;}
export function force(p,q){return 2*p.Q*q/p.e;}
export function fieldEnergy(p,q,x){
 return (2*p.l*q*q+(p.l+x)*(q-p.Q)**2+(p.l-x)*(q+p.Q)**2)/(2*p.e);
}
export function plateState(p,mode,t){
 if(!['short','isolated'].includes(mode)||!Number.isFinite(t)||t<0||t>p.duration)throw new RangeError('invalid state');
 const K=mode==='short'?p.K:p.k,w=Math.sqrt(K/p.m),x=p.A*Math.cos(w*t),v=-p.A*w*Math.sin(w*t),q=mode==='short'?p.Q*x/(2*p.l):0;
 return {x,v,q,w,t,K,V:voltage(p,q,x),F:force(p,q)};
}
export function plateGraphic(p,s){
 const y=100+24*s.x/p.A;
 // Draw a spring with evenly spaced turns so that its endpoints always follow the plates.
 const end=y-3, start=67,n=8, pts=Array.from({length:n},(_,i)=>(142+(i%2===0?-7:7))+' '+(start+(end-start)*(i+1)/(n+1))).join('L');
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 204" role="img" aria-label="固定された外側の板4枚と上下する中央板。中央板の基準位置を破線で示す。"><g stroke="#435462" fill="none" stroke-width="5"><path d="M77 24H207M77 64H207M77 136H207M77 176H207"/><path d="M77 '+y+'H207" stroke="#226d9b"/></g><path d="M70 100H221" stroke="#8a969f" stroke-dasharray="4 4"/><path d="M142 '+start+'L'+pts+'L142 '+end+'" stroke="#435462" fill="none" stroke-width="1.5"/><g font-size="13" fill="#263746"><text x="18" y="28">板5</text><text x="18" y="68">板4</text><text x="18" y="'+(y+4)+'">板3</text><text x="18" y="140">板2</text><text x="18" y="180">板1</text><text x="240" y="28" class="svg-math-label">+q</text><text x="240" y="68" class="svg-math-label">−Q</text><text x="240" y="'+(y+4)+'" class="svg-math-label">+2Q</text><text x="240" y="140" class="svg-math-label">−Q</text><text x="240" y="180" class="svg-math-label">−q</text><text x="180" y="199" text-anchor="middle">変位拡大・破線は基準位置</text></g></svg>';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function plateGraph(p,mode,t){
 const X=z=>60+280*z/p.duration,Y=x=>76-46*x/p.A;
 const points=Array.from({length:241},(_,i)=>{const s=plateState(p,mode,p.duration*i/240);return (i?'L':'M')+X(s.t).toFixed(2)+' '+Y(s.x).toFixed(2);}).join(' ');
 const s=plateState(p,mode,t);
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 150" role="img" aria-label="中央板の変位と時間のグラフ。丸は現在の状態。"><g stroke="#647887" fill="none"><path d="M60 23V126H340M60 76H340" stroke-dasharray="4 3"/><path d="'+points+'" stroke="#226d9b" stroke-width="2"/><path d="M'+X(t)+' 23V126" stroke-dasharray="3 3"/><circle cx="'+X(t)+'" cy="'+Y(s.x)+'" r="4" fill="#226d9b" stroke="white"/></g><g font-size="12" fill="#263746"><text x="60" y="15">変位 (mm)</text><text x="53" y="34" text-anchor="end">'+(p.A*1000).toFixed(2)+'</text><text x="53" y="80" text-anchor="end">0</text><text x="53" y="125" text-anchor="end">'+(-p.A*1000).toFixed(2)+'</text><text x="60" y="141">0</text><text x="200" y="141" text-anchor="middle">時間 (s)</text><text x="340" y="141" text-anchor="end">'+p.duration+'</text></g></svg>';
}
export function plateOutput(s){
 return '時刻 '+s.t.toFixed(2)+' s / 変位 '+(s.x*1000).toFixed(3)+' mm / 板5の電荷 '+(s.q*1e12).toFixed(1)+' pC / 周期 '+(2*Math.PI/s.w).toFixed(3)+' s';
}
export function plateAnimation(a){
 const p=plateParams(a.params),s=plateState(p,'short',0);
 return '<section class="animation" data-animation-kind="em-269-plates" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="五枚式コンデンサーの振動"><h4>外板の接続と振動</h4><p>'+esc(a.learningGoal)+'</p><div data-plates>'+plateGraphic(p,s)+'</div><div class="controls"><label>接続 <select data-mode><option value="short">短絡</option><option value="isolated">孤立（外板の電荷ゼロ）</option></select></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時間 (s) <input type="range" data-time min="0" max="'+p.duration+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(plateOutput(s))+'</output><figure><div data-graph>'+plateGraph(p,'short',0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
