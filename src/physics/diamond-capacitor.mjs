// SI units; capacitance leading-order model.
export function diamondParams(p){
 if(!p||!['L','g','h','m','V','kappa','eps','b'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.kappa<=1||p.b>=p.L/2)throw new RangeError('diamond parameters');
 return {...p,Ce:p.eps*p.L*p.L/(2*p.g+p.h),alpha:p.eps*(1/(2*p.g+p.h/p.kappa)-1/(2*p.g+p.h))};
}
export function diamondState(p,x){
 if(!Number.isFinite(x))throw new RangeError('position');
 const z=Math.abs(x),S=z<=p.L/2?p.L*p.L/2-z*z:z<=p.L?(p.L-z)**2:0;
 const dS=z<=p.L/2?-2*x:z<=p.L?-2*Math.sign(x)*(p.L-z):0;
 const C=p.Ce+p.alpha*S,Cstar=p.Ce+p.alpha*p.L*p.L/2,Fv=p.V*p.V*p.alpha*dS/2,Fq=Fv*(Cstar/C)**2;
 return {x,S,C,Cstar,Fv,Fq};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function diamondOutput(s){return '変位 '+(s.x*100).toFixed(1)+' cm ／ 容量 '+(s.C*1e9).toFixed(3)+' nF ／ 接続時 '+(s.Fv*1e3).toFixed(3)+' mN ／ 切断時 '+(s.Fq*1e3).toFixed(3)+' mN';}
export function diamondMotion(p,s){
 const cx=170+90*s.x/p.L,pts=[cx-45,95,cx,50,cx+45,95,cx,140].reduce((a,v,i)=>a+(i%2?',':' ')+v,'').trim();
 const arrow=s.Fv===0?'': '<path d="M'+cx+' 95h'+(-Math.sign(s.x)*24)+'" stroke="#195f99" stroke-width="2.5" marker-end="url(#diamond-force)"/>';
 return '<svg viewBox="0 0 340 173" role="img" aria-label="固定正方形極板と斜めの誘電体。重なる領域を濃く示し、中央への電気力を矢印で表示。"><defs><clipPath id="diamond-clip"><rect x="125" y="50" width="90" height="90"/></clipPath><marker id="diamond-force" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6z" fill="#195f99"/></marker></defs><rect x="125" y="50" width="90" height="90" fill="#d9e8f0" stroke="#435462" stroke-width="1.5"/><polygon points="'+pts+'" fill="#e7cfa8" fill-opacity=".5" stroke="#9b642c" stroke-width="1.6"/><polygon points="'+pts+'" fill="#bc8545" fill-opacity=".65" clip-path="url(#diamond-clip)"/><path d="M170 43V147" stroke="#435462" stroke-dasharray="3 3"/>'+arrow+'<g fill="#263746" font-size="12" stroke="white" stroke-width="2" paint-order="stroke fill"><text x="125" y="40">固定極板</text><text x="'+cx+'" y="48" text-anchor="middle">誘電体</text><text x="170" y="161" text-anchor="middle">0</text><text x="10" y="20">上面（重複部を着色）</text></g></svg>';
}
export function diamondGraph(p,s){
 const X=x=>170+130*x/p.L,Y=f=>86-54*f/(p.alpha*p.V*p.V*p.L/2*(1+p.alpha*p.L*p.L/(2*p.Ce))**2);
 const curve=k=>Array.from({length:101},(_,i)=>{const x=p.L*(i/50-1);return (i?'L':'M')+X(x).toFixed(2)+' '+Y(diamondState(p,x)[k]).toFixed(2);}).join(' ');
 return '<svg viewBox="0 0 340 187" role="img" aria-label="電気力は中央と端でゼロ、内側で定電圧は直線。切断時の絶対値が大きい。"><g fill="none" stroke="#435462"><path d="M40 86H320M170 18V149"/><path d="'+curve('Fv')+'" stroke="#195f99" stroke-width="2.5"/><path d="'+curve('Fq')+'" stroke="#9b4d19" stroke-width="2" stroke-dasharray="5 3"/><path d="M'+X(s.x)+' 18V149" stroke="#657788" stroke-dasharray="2 4"/></g><circle cx="'+X(s.x)+'" cy="'+Y(s.Fv)+'" r="4" fill="#195f99"/><circle cx="'+X(s.x)+'" cy="'+Y(s.Fq)+'" r="3" fill="#9b4d19"/><g fill="#263746" font-size="12" stroke="white" stroke-width="2" paint-order="stroke fill"><text class="svg-math-label" x="178" y="18">F</text><text x="176" y="100">0</text><text class="svg-math-label" x="40" y="161" text-anchor="middle">−L</text><text class="svg-math-label" x="300" y="161" text-anchor="middle">L</text><text class="svg-math-label" x="322" y="82">x</text><text x="55" y="180">実線：接続</text><text x="195" y="180">破線：切断</text></g></svg>';
}
export function diamondAnimation(a){
 const p=diamondParams(a.params),s=diamondState(p,p.b);
 return '<section class="animation animation-focus" data-animation-kind="diamond-capacitor" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>誘電体と電気力</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+diamondMotion(p,s)+'</div></figure><div class="controls"><label class="slider-label">変位（手動）<input data-time type="range" min="'+(-p.L)+'" max="'+p.L+'" step="'+p.L/1000+'" value="'+p.b+'"></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button></div><output data-state aria-live="off">'+esc(diamondOutput(s))+'</output><figure><div data-graph>'+diamondGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
