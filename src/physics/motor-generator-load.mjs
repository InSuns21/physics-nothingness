export function motorParams(raw){
 for(const key of ['E','rm','rg','k','duration'])if(!Number.isFinite(raw[key])||raw[key]<=0)throw new RangeError('motor-generator '+key);
 return {...raw,a:4*raw.rm+raw.rg,Pmax:raw.E**2/(4*raw.rm+raw.rg)};
}
export function motorState(p,x){
 if(!Number.isFinite(x)||x<0)throw new RangeError('load ratio');
 const R=x*p.a,Ig=2*p.E/(p.a+R),Im=2*Ig,omega=(p.rg+R)*Ig/(2*p.k),P=R*Ig**2,Pin=p.E*Im,Pm=p.rm*Im**2,Pg=p.rg*Ig**2;
 return {x,R,Ig,Im,omega,P,Pin,Pm,Pg,eta:P/Pin,y:P/p.Pmax};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function motorOutput(s){return 'R = '+s.R.toFixed(2)+' Ω / Iₘ = '+s.Im.toFixed(2)+' A / I_g = '+s.Ig.toFixed(2)+' A / ω = '+s.omega.toFixed(2)+' rad/s / 負荷電力 '+s.P.toFixed(2)+' W / 供給 '+s.Pin.toFixed(2)+' W';}
export function motorDevice(p,s){
 const w=s.omega/(p.E/p.k),angle=90*w;
 return '<svg viewBox="0 0 340 125" role="img" aria-label="共通軸の電動機と発電機。定常角速度の指示針と電流値"><g fill="#f4f7fa" stroke="#344658" stroke-width="2"><rect x="106" y="51" width="128" height="12" fill="#aab6c1"/><circle cx="78" cy="57" r="28"/><circle cx="262" cy="57" r="28"/><path d="M78 57l0 -22M262 57l0 -22" stroke="#236b99"/><path data-motor-pointer d="M78 57l22 0" transform="rotate('+(-angle)+' 78 57)" stroke="#a64b21" stroke-width="3"/><path d="M262 57l22 0" transform="rotate('+(-angle)+' 262 57)" stroke="#a64b21" stroke-width="3"/></g><g fill="#263746" font-size="13" text-anchor="middle"><text x="78" y="17">電動機</text><text x="262" y="17">発電機</text><text x="78" y="105">Iₘ '+s.Im.toFixed(2)+' A</text><text x="262" y="105">I_g '+s.Ig.toFixed(2)+' A</text><text x="170" y="32">共通軸・速度指示</text><text x="170" y="82">ω '+s.omega.toFixed(1)+' rad/s</text></g></svg>';
}
export function motorGraph(p,s){
 const X=x=>39+67*x,Y=y=>161-130*y;
 const path=Array.from({length:161},(_,i)=>{const z=motorState(p,i/40);return(i?'L':'M')+X(z.x).toFixed(2)+' '+Y(z.y).toFixed(2)}).join('');
 return '<svg viewBox="0 0 340 230" role="img" aria-label="負荷電力比と電力配分の理論曲線"><path d="M39 15V161H321" stroke="#344658" fill="none" stroke-width="1.5"/><path d="M39 31H106V161" stroke="#aab6c1" stroke-dasharray="4 4" fill="none"/><path d="'+path+'" stroke="#236b99" fill="none" stroke-width="2.5"/><circle data-motor-point cx="'+X(s.x)+'" cy="'+Y(s.y)+'" r="5" fill="#a64b21" stroke="white"/><g fill="#263746" font-size="13"><text x="4" y="13">P/Pmax</text><text x="30" y="165" text-anchor="end">0</text><text x="30" y="35" text-anchor="end">1</text><text x="106" y="179" text-anchor="middle">1</text><text x="307" y="179" text-anchor="middle">4</text><text x="311" y="192" text-anchor="end">R/a</text></g><rect x="39" y="200" width="268" height="14" fill="#aab6c1"/><rect x="39" y="200" width="'+268*s.eta+'" height="14" fill="#a64b21"/><g font-size="12" fill="#263746"><text x="39" y="228">負荷 '+(100*s.eta).toFixed(1)+'%</text><text x="307" y="228" text-anchor="end">内部 '+(100*(1-s.eta)).toFixed(1)+'%</text></g></svg>';
}
export function motorAnimation(a){
 const p=motorParams(a.params),s=motorState(p,1);
 return '<section class="animation" data-animation-kind="motor-generator-load" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="電動機と発電機の定常状態の比較"><h4>抵抗を替えたときの共通軸</h4><div data-motor-device>'+motorDevice(p,s)+'</div><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">最大点</button><label class="slider-label">抵抗比 R/a <input data-time type="range" min="0" max="4" step="0.01" value="1"></label><button data-motor-short type="button">短絡</button></div><output data-state aria-live="off">'+esc(motorOutput(s))+'</output><figure><div data-motor-graph>'+motorGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><p>'+esc(a.learningGoal)+'</p></section>';
}
