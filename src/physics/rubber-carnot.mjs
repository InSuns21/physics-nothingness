// Reversible cycle. s is a dimensionless path coordinate, not time.
export function rubberParams(raw){
 const {A,C,Tc,Th,Lmin,Lmax,duration}=raw;
 if(![A,C,Tc,Th,Lmin,Lmax,duration].every(v=>Number.isFinite(v)&&v>0)||Th<=Tc||Lmax<=Lmin)throw new RangeError('rubber cycle parameters');
 const d=C/A*Math.log(Th/Tc),x=Lmax-Lmin-d;
 if(!(x>0))throw new RangeError('no positive cycle');
 return {...raw,d,x};
}
export function rubberState(p,s){
 if(!Number.isFinite(s)||s<0||s>4)throw new RangeError('rubber cycle path');
 const {A,C,Tc,Th,Lmin,d,x}=p;
 let L,T,Qin=0,Qout=0,stage;
 if(s<=1){L=Lmin+x*s;T=Tc;Qout=A*Tc*x*s;stage='低温伸長';}
 else if(s<=2){L=Lmin+x+d*(s-1);T=Tc*Math.exp(A*d*(s-1)/C);Qout=A*Tc*x;stage='断熱伸長';}
 else if(s<=3){L=Lmin+x+d-x*(s-2);T=Th;Qout=A*Tc*x;Qin=A*Th*x*(s-2);stage='高温収縮';}
 else{L=Lmin+d*(4-s);T=Tc*Math.exp(A*d*(4-s)/C);Qout=A*Tc*x;Qin=A*Th*x;stage='断熱収縮';}
 const dU=C*(T-Tc), W=Qin-Qout-dU;
 return {L,T,X:A*T,Qin,Qout,dU,W,stage};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const fmt=v=>(Math.abs(v)<1e-10?0:v).toFixed(3);
export function rubberOutput(s){return s.stage+' / 長さ = '+fmt(s.L)+' m / 温度 = '+s.T.toFixed(1)+' K / 張力 = '+s.X.toFixed(2)+' N / 累積仕事 = '+fmt(s.W)+' J / 累積吸熱 = '+fmt(s.Qin)+' J / 累積放熱 = '+fmt(s.Qout)+' J';}
export function rubberGraphic(p,s){
 const x=l=>58+235*(l-p.Lmin)/(p.Lmax-p.Lmin),y=t=>205-100*(t-p.Tc)/(p.Th-p.Tc);
 const points=Array.from({length:161},(_,i)=>rubberState(p,i/40));
 const path=points.map((v,i)=>(i?'L':'M')+x(v.L).toFixed(2)+' '+y(v.T).toFixed(2)).join(' ')+'Z';
 const end=58+235*s.L/p.Lmax;
 const cold= s.T.toFixed(1)+' K';
 return '<svg viewBox="0 0 340 250" role="img" aria-label="紐の長さと張力長さ図の状態点"><rect x="42" y="12" width="16" height="38" fill="#d4dbe0" stroke="#344658"/><path d="M58 31H'+end+'" stroke="#a64b21" stroke-width="5" stroke-linecap="round"/><rect x="'+end+'" y="16" width="15" height="30" rx="3" fill="#d4dbe0" stroke="#344658"/><text x="58" y="68" font-size="13" fill="#263746">'+cold+'</text><path d="M48 84V220H312" fill="none" stroke="#344658" stroke-width="1.5"/><path d="'+path+'" fill="#e2edf3" stroke="#236b99" stroke-width="2"/><circle data-rubber-point cx="'+x(s.L)+'" cy="'+y(s.T)+'" r="5" fill="#a64b21" stroke="white"/><g fill="#263746" font-size="12" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="22" y="83" class="svg-math-label">X</text><text x="311" y="240" class="svg-math-label">L</text><text x="42" y="209" text-anchor="end">'+(p.A*p.Tc).toFixed(0)+'</text><text x="42" y="109" text-anchor="end">'+(p.A*p.Th).toFixed(0)+'</text><text x="58" y="236" text-anchor="middle">'+p.Lmin.toFixed(2)+'</text><text x="293" y="236" text-anchor="middle">'+p.Lmax.toFixed(2)+'</text></g></svg>';
}
export function rubberAnimation(a){
 const p=rubberParams(a.params),s=rubberState(p,0);
 return '<section class="animation" data-animation-kind="rubber-carnot" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="紐の熱サイクル"><h4>紐の伸縮と張力</h4><figure><div data-rubber-graphic>'+rubberGraphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">経路の進み具合 <input data-time type="range" min="0" max="4" step="0.001" value="0"></label><button data-rubber-end type="button">一周</button></div><output data-state aria-live="off">'+esc(rubberOutput(s))+'</output><p>'+esc(a.caption)+'</p><p>'+esc(a.learningGoal)+'</p></section>';
}
