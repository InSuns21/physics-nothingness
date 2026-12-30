// SI units. x is normalized operation progress, not physical time.
export function em036Params(p){
 if(!['Cs','c','V0','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!(p.c<p.Cs)||!Number.isInteger(p.cycles)||p.cycles<1||p.cycles>12)throw new RangeError('EM-036 parameters');
 return {...p,r:p.Cs/(p.Cs+p.c),E0:p.Cs*p.V0**2/2};
}
export function em036State(p,x){
 if(!Number.isFinite(x)||x<0||x>2*p.cycles)throw new RangeError('EM-036 progress');
 const n=Math.max(0,Math.ceil(x/2)-1),f=x-2*n,U=p.V0*p.r**n,final=p.r*U;
 const share=f<=1, vS=share?U-(U-final)*f:final, vC=share?final*f:final*(2-f);
 const main=p.Cs*vS**2/2,small=p.c*vC**2/2,initial=p.Cs*U**2/2;
 const fullShare=initial-(p.Cs+p.c)*final**2/2;
 const past=p.E0-initial, H0=past/(1+p.r),D0=past*p.r/(1+p.r);
 const H=H0+(share?initial-main-small:fullShare),D=D0+(share?0:p.c*final**2/2-small);
 return {x,n:n+1,done:Math.floor(x/2),vS,vC,main,small,H,D,total:main+small+H+D,stage:x===0?'初期状態':f===2?'放電終了・両方開':f===1?'接続後・平衡':share?'接続・電荷移動':'切離し・放電',s1:x>0&&share,s2:f>1&&f<2};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const fmt=(v,d=2)=>(Math.abs(v)<0.5*10**(-d)?0:v).toFixed(d);
export function em036Output(s){
 return '操作 '+s.n+'・'+s.stage+' / 完了 '+s.done+'回 / 大：'+fmt(s.vS)+' V / 小：'+fmt(s.vC)+' V / R₁累積：'+fmt(s.H*1e6)+' μJ / R₂累積：'+fmt(s.D*1e6)+' μJ / 合計：'+fmt(s.total*1e6)+' μJ';
}
export function em036Graphic(p,s){
 const label='font-size="13" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round"';
 let bx=24;
 const bars=[['#195f99',s.main],['#54926e',s.small],['#a64b21',s.H],['#7765ab',s.D]].map(([color,e])=>{const w=Math.max(0,352*e/p.E0),bar='<rect x="'+bx.toFixed(4)+'" y="170" width="'+w.toFixed(4)+'" height="12" fill="'+color+'"/>';bx+=w;return bar;}).join('');
 return '<svg viewBox="0 0 400 212" role="img" aria-label="スイッチ、電圧と各コンデンサーおよび抵抗のエネルギー"><g fill="none" stroke="#334155" stroke-width="2.3" stroke-linejoin="round"><path d="M60 76V38H95M115 38H136M136 38l6 -7 8 14 8 -14 8 14 8 -14 8 7H220V76M60 96V144H335V85M220 96V144M40 76H80M40 96H80M200 76H240M200 96H240M220 38H256M276 38H335V57M335 57l-7 6 14 8 -14 8 7 6"/><path d="M95 38L'+(s.s1?'115 38':'115 21')+'M256 38L'+(s.s2?'276 38':'276 21')+'"/><circle cx="95" cy="38" r="3" fill="white"/><circle cx="115" cy="38" r="3" fill="white"/><circle cx="256" cy="38" r="3" fill="white"/><circle cx="276" cy="38" r="3" fill="white"/></g><g '+label+'><text x="102" y="15" text-anchor="middle">S₁</text><text x="160" y="24" text-anchor="middle">R₁</text><text x="266" y="15" text-anchor="middle">S₂</text><text x="350" y="72">R₂</text><text x="60" y="119" text-anchor="middle">Cₛ</text><text x="220" y="119" text-anchor="middle">c</text><text x="60" y="66" text-anchor="middle">'+fmt(s.vS)+' V</text><text x="220" y="66" text-anchor="middle">'+fmt(s.vC)+' V</text><text x="24" y="162">初期エネルギーの内訳</text>'+bars+'<rect x="24" y="170" width="352" height="12" fill="none" stroke="#334155"/><text x="24" y="202" fill="#195f99">大：蓄電</text><text x="111" y="202" fill="#38724e">小：蓄電</text><text x="210" y="202" fill="#a64b21">R₁熱</text><text x="292" y="202" fill="#7765ab">R₂熱</text></g></svg>';
}
export function em036Graph(p,s){
 const X=n=>45+320*n/p.cycles,Y=v=>145-117*v;
 let g='';
 for(const [color,fn] of [['#195f99',n=>p.r**n],['#a64b21',n=>1-p.r**(2*n)]]){
 const pts=Array.from({length:p.cycles+1},(_,n)=>[X(n),Y(fn(n))]);
 g+='<path d="'+pts.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ')+'" stroke="'+color+'" stroke-width="2" fill="none"/>'+pts.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="'+color+'"/>').join('')+'<circle cx="'+X(s.done)+'" cy="'+Y(fn(s.done))+'" r="6" stroke="'+color+'" stroke-width="2" fill="white"/>';
 }
 return '<svg viewBox="0 0 400 190" role="img" aria-label="終了時の電圧比と累積熱の割合、完了回数の位置"><g fill="none" stroke="#334155"><path d="M45 28V145H365"/><path d="M45 28H365M45 86.5H365" stroke="#cbd5e1" stroke-dasharray="4 4"/></g>'+g+'<g fill="#263746" font-size="12" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="36" y="32" text-anchor="end">1</text><text x="36" y="90" text-anchor="end">0.5</text><text x="36" y="149" text-anchor="end">0</text><text x="65" y="15" fill="#195f99">電圧比</text><text x="220" y="15" fill="#a64b21">累積熱比</text>'+Array.from({length:p.cycles+1},(_,n)=>'<text x="'+X(n)+'" y="162" text-anchor="middle">'+n+'</text>').join('')+'<text x="365" y="183" text-anchor="end">完了回数 n</text></g></svg>';
}
export function em036Animation(a){
 const p=em036Params(a.params),s=em036State(p,0);
 return '<section class="animation" data-animation-kind="em-036" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="反復する電荷移動"><h4>電荷移動と発熱</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-em036-graphic>'+em036Graphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">操作の進み具合 <input data-time type="range" min="0" max="'+2*p.cycles+'" step="0.01" value="0"></label><button data-next type="button">次の段階の終点</button></div><output data-state aria-live="off">'+esc(em036Output(s))+'</output><figure><div data-em036-graph>'+em036Graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
