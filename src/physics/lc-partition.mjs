// Ideal LC circuit. SI inputs; x is elapsed time divided by one complete switching cycle.
export function lcParams(p){
 if(!['C','L','V','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!Number.isInteger(p.cycles)||p.cycles<1||p.cycles>20)throw new RangeError('LC parameters');
 const t1=Math.PI/2*Math.sqrt(p.L*p.C),E0=.5*p.C*p.V**2;
 return {...p,t1,cycleTime:3*t1,E0};
}
export function lcState(p,x){
 if(!Number.isFinite(x)||x<0||x>p.cycles)throw new RangeError('LC time');
 // At integer endpoints display the just-detached capacitor, not the new one.
 const n=Math.max(0,Math.ceil(x)-1),f=x-n,Vn=p.V*(-.5)**n,Im=Vn*Math.sqrt(p.C/p.L);
 let v,i,va,stage,closed;
 if(f===0){v=Vn;i=0;va=0;stage='初期状態';closed=false;}
 else if(Math.abs(f-1/3)<1e-14){v=0;i=Im;va=0;stage='接続';closed=true;}
 else if(f<1/3){const a=1.5*Math.PI*f;v=Vn*Math.cos(a);i=Im*Math.sin(a);va=0;stage='主回路のみ';closed=false;}
 else if(f<1){const a=3*Math.PI/4*(f-1/3);v=-Vn/2*Math.sin(a);i=Im*Math.cos(a);va=v;stage='並列接続中';closed=true;}
 else{v=-Vn/2;i=0;va=v;stage='切離し';closed=false;}
 const main=.5*p.C*v*v,aux=1.5*p.C*va*va,mag=.5*p.L*i*i,stored=p.E0*(1-4**(-n));
 const q=p.C*v,qa=3*p.C*va,iMain=closed?-i/4:-i,iAux=closed?-3*i/4:0;
 return {x,n:n+1,f,t:x*p.cycleTime,v,i,va,stage,closed,main,aux,mag,stored,q,qa,iMain,iAux,total:main+aux+mag+stored};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const fmt=(v,d=2)=>(Math.abs(v)<.5*10**(-d)?0:v).toFixed(d);
export function lcOutput(s){
 return '第'+s.n+'回・'+s.stage+' / t = '+fmt(s.t*1000,2)+' ms / v = '+fmt(s.v,2)+' V / I = '+fmt(s.i*1000,2)+' mA / 追加枝電圧 = '+fmt(s.va,2)+' V / 主 = '+fmt(s.main*1e6)+' μJ / コイル = '+fmt(s.mag*1e6)+' μJ / 表示中の追加 = '+fmt(s.aux*1e6)+' μJ / 先に保管 = '+fmt(s.stored*1e6)+' μJ / 合計 = '+fmt(s.total*1e6)+' μJ';
}
export function lcGraphic(p,s){
 const label='font-size="14" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round"';
 const charge=(x,v)=>Math.abs(v)<1e-10?'':('<text x="'+(x-35)+'" y="92" fill="#195f99">'+(v>0?'＋':'−')+'</text><text x="'+(x-35)+'" y="119" fill="#a64b21">'+(v>0?'−':'＋')+'</text>');
 const flow=(x,y0,y1,i)=>Math.abs(i)<1e-12?'':'<path d="M'+x+' '+(i>0?y0:y1)+'V'+(i>0?y1:y0)+'l-5 '+(i>0?-7:7)+'m5 '+(i>0?7:-7)+'l5 '+(i>0?-7:7)+'" stroke="#195f99" stroke-width="'+(1.4+2.6*Math.abs(i)/(p.V*Math.sqrt(p.C/p.L))).toFixed(2)+'" fill="none"/>';
 const segments=[['#195f99',s.main],['#a64b21',s.mag],['#54926e',s.aux],['#909aa8',s.stored]];
 let bx=24;const bars=segments.map(([color,e])=>{const w=352*e/p.E0,bar='<rect x="'+bx.toFixed(3)+'" y="182" width="'+w.toFixed(3)+'" height="13" fill="'+color+'"/>';bx+=w;return bar}).join('');
 return '<svg viewBox="0 0 400 222" role="img" aria-label="LC回路のスイッチ、電荷の極性、電流の向きとエネルギー分配"><g fill="none" stroke="#334155" stroke-width="2.3" stroke-linejoin="round"><path d="M65 60V32H310M65 138V155H310V110M65 60q18 9 0 18q18 9 0 18q18 9 0 18q18 9 0 18V138M174 32V83M174 110V155M151 83H197M151 110H197M310 32V47M310 70V83M287 83H333M287 110H333M310 47L'+(s.closed?'310 70':'335 64')+'"/><circle cx="310" cy="47" r="3" fill="white"/><circle cx="310" cy="70" r="3" fill="white"/></g><g '+label+'><text x="200" y="18" text-anchor="middle">第'+s.n+'回　'+s.stage+'</text><text x="88" y="101">L</text><text x="18" y="100">I</text>'+flow(43,66,128,s.i)+'<text x="174" y="143" text-anchor="middle">C</text><text x="310" y="143" text-anchor="middle">3C</text><text x="353" y="60">S</text>'+charge(174,s.v)+charge(310,s.va)+'<text x="24" y="174">エネルギー（初期値に対する割合）</text>'+bars+'<rect x="24" y="182" width="352" height="13" fill="none" stroke="#334155"/><text x="24" y="211" fill="#195f99">主</text><text x="78" y="211" fill="#a64b21">コイル</text><text x="162" y="211" fill="#38724e">追加</text><text x="239" y="211" fill="#657484">先に保管</text></g></svg>';
}
export function lcAnimation(a){
 const p=lcParams(a.params),s=lcState(p,0);
 return '<section class="animation" data-animation-kind="lc-partition" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="LC回路の状態とエネルギー"><h4>電気振動とエネルギー分配</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-lc-graphic>'+lcGraphic(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">操作の進み具合 <input data-time type="range" min="0" max="'+p.cycles+'" step="any" value="0"></label><button data-lc-connect type="button">次の接続</button><button data-lc-detach type="button">次の切離し</button></div><output data-state aria-live="off">'+esc(lcOutput(s))+'</output></section>';
}
