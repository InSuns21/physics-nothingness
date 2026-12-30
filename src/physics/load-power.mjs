export function powerParams(raw){
 if(!['E','r','duration'].every(k=>Number.isFinite(raw[k])&&raw[k]>0))throw new RangeError('load parameters');
 return {...raw,Pmax:raw.E**2/(4*raw.r)};
}
export function powerState(p,x){
 if(!Number.isFinite(x)||x<0)throw new RangeError('load ratio');
 const R=x*p.r,I=p.E/(p.r+R),V=I*R,P=I*V,Pi=I**2*p.r,eta=x/(1+x);
 return {x,R,I,V,P,Pi,eta,y:P/p.Pmax};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function powerOutput(s){return 'R = '+s.R.toFixed(2)+' Ω / I = '+s.I.toFixed(2)+' A / V = '+s.V.toFixed(2)+' V / 負荷電力 = '+s.P.toFixed(2)+' W / 内部消費電力 = '+s.Pi.toFixed(2)+' W / 効率 = '+(100*s.eta).toFixed(1)+'%';}
export function powerGraphic(p,s){
 const X=x=>35+65*x,Y=y=>155-128*y;
 const path=Array.from({length:201},(_,i)=>{const z=powerState(p,i/50);return (i?'L':'M')+X(z.x).toFixed(2)+' '+Y(z.y).toFixed(2)}).join('');
 return '<svg viewBox="0 0 340 240" role="img" aria-label="抵抗比、負荷電力と電力配分"><path d="M35 15V155H310" stroke="#344658" fill="none" stroke-width="1.5"/><path d="M35 27H100V155M35 59H230" stroke="#aab6c1" stroke-dasharray="4 4" fill="none"/><path d="'+path+'" stroke="#236b99" fill="none" stroke-width="2.5"/><circle data-power-point cx="'+X(s.x)+'" cy="'+Y(s.y)+'" r="5" fill="#a64b21" stroke="white"/><g fill="#263746" font-size="13" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="2" y="13">P/Pₘₐₓ</text><text x="305" y="183">R/r</text><text x="26" y="159">0</text><text x="26" y="31">1</text><text x="100" y="173" text-anchor="middle">1</text><text x="230" y="173" text-anchor="middle">3</text><text x="295" y="173" text-anchor="middle">4</text><text x="35" y="196">供給電力の配分</text></g><rect x="35" y="204" width="260" height="16" fill="#aab6c1"/><rect data-power-share x="35" y="204" width="'+260*s.eta+'" height="16" fill="#a64b21"/><g font-size="12" fill="#263746"><text x="35" y="235">負荷 '+(100*s.eta).toFixed(1)+'%</text><text x="295" y="235" text-anchor="end">内部 '+(100*(1-s.eta)).toFixed(1)+'%</text></g></svg>';
}
export function powerAnimation(a){
 const p=powerParams(a.params),s=powerState(p,1);
 return '<section class="animation" data-animation-kind="load-power" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="抵抗と負荷電力の比較"><h4>抵抗を変えたときの電力配分</h4><figure><div data-power-graphic>'+powerGraphic(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">最大点</button><label class="slider-label">抵抗比 R/r <input data-time type="range" min="0.01" max="4" step="0.000001" value="1"></label><button data-power-low type="button">R=r/3</button><button data-power-high type="button">R=3r</button></div><output data-state aria-live="off">'+esc(powerOutput(s))+'</output><p>'+esc(a.learningGoal)+'</p></section>';
}
