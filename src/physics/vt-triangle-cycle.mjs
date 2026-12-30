// Path position s is dimensionless, not physical time.
export function vtParams(raw){
 if(!['p0','V0','duration'].every(k=>Number.isFinite(raw[k])&&raw[k]>0))throw new RangeError('vt cycle parameters');
 return {...raw,scale:raw.p0*raw.V0};
}
export function vtState(p,s){
 if(!Number.isFinite(s)||s<0||s>3)throw new RangeError('vt path position');
 let v,T,W,Qin,Qout;
 if(s<=1){v=1+s;T=v*v;W=(T-1)/2;Qin=2*(T-1);Qout=0;}
 else if(s<=2){v=2;T=6-2*s;W=1.5;Qin=6;Qout=3*(s-1);}
 else{v=4-s;T=v;W=1.5-(s-2);Qin=6;Qout=3+2.5*(s-2);}
 const pr=T/v;
 return {v,T,pr,p:pr*p.p0,V:v*p.V0,W:W*p.scale,Qin:Qin*p.scale,Qout:Qout*p.scale,dU:1.5*(T-1)*p.scale};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const fmt=v=>v.toFixed(2);
export function vtOutput(s){return 'V/V₀ = '+fmt(s.v)+' / T/T₀ = '+fmt(s.T)+' / p/p₀ = '+fmt(s.pr)+' / 累積仕事 = '+fmt(s.W)+' J / 累積受熱 = '+fmt(s.Qin)+' J / 累積放熱 = '+fmt(s.Qout)+' J / ΔU = '+fmt(s.dU)+' J';}
export function vtGraphic(s){
 const X=v=>32+66*v,Y=t=>142-28*t,Z=p=>142-56*p,dx=202;
 const graph=(off,y,max,path,label)=>'<g transform="translate('+off+' 0)"><path d="M32 14V142H180" stroke="#344658" stroke-width="1.5" fill="none"/><path d="'+path+'" fill="none" stroke="#236b99" stroke-width="2.5"/><path d="M98 142V'+y(1)+'M164 142V'+y(max)+'M32 '+y(1)+'H98M32 '+y(max)+'H164" stroke="#aab6c1" stroke-dasharray="3 3" fill="none"/><g font-size="12" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="1" y="13">'+label+'</text><text x="142" y="168">V/V₀</text><text x="22" y="146">0</text><text x="98" y="157" text-anchor="middle">1</text><text x="164" y="157" text-anchor="middle">2</text><text x="23" y="'+(y(1)+4)+'" text-anchor="end">1</text><text x="23" y="'+(y(max)+4)+'" text-anchor="end">'+max+'</text></g></g>';
 return '<svg viewBox="0 0 400 174" role="img" aria-label="温度体積図と圧力体積図の同時変化">'+graph(0,Y,4,'M98 114Q131 86 164 30L164 86Z','T/T₀')+graph(dx,Z,2,'M98 86L164 30V86Z','p/p₀')+'<circle data-vt-point cx="'+X(s.v)+'" cy="'+Y(s.T)+'" r="5" fill="#a64b21" stroke="white"/><circle data-pv-point cx="'+(dx+X(s.v))+'" cy="'+Z(s.pr)+'" r="5" fill="#a64b21" stroke="white"/></svg>';
}
export function vtAnimation(a){
 const p=vtParams(a.params),s=vtState(p,0);
 return '<section class="animation" data-animation-kind="vt-triangle-cycle" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="温度体積図と圧力体積図の同期"><h4>二つのグラフの状態点</h4><figure><div data-vt-graphic>'+vtGraphic(s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">経路の進み具合 <input data-time type="range" min="0" max="3" step="0.001" value="0"></label><button data-vt-end type="button">一周</button></div><output data-state aria-live="off">'+esc(vtOutput(s))+'</output><p>'+esc(a.learningGoal)+'</p></section>';
}
