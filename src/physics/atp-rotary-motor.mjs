export function atpParams(raw){
 for(const k of ['n','s','e','epsilon','b','duration'])if(!Number.isFinite(raw[k])||raw[k]<=0)throw new RangeError('ATP '+k);
 if(!Number.isInteger(raw.n)||!Number.isInteger(raw.s))throw new RangeError('ATP counts');
 return {...raw,U0:raw.s*raw.epsilon/(raw.n*raw.e),f0:raw.s*raw.epsilon/raw.b};
}
export function atpState(p,x){
 if(!Number.isFinite(x)||x<0)throw new RangeError('ATP voltage ratio');
 const U=x*p.U0,f=p.f0*(x-1),I=p.n*p.e*f,J=p.s*f,heat=p.b*f*f,electric=U*I,chemical=p.epsilon*J;
 return {x,U,f,I,J,heat,electric,chemical,mode:f>0?'正回転・合成':f<0?'逆回転・分解':'正味の回転なし'};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const fmt=x=>x===0?'0':x.toExponential(2);
export function atpOutput(s){return 'U = '+s.U.toFixed(3)+' V / f = '+s.f.toFixed(1)+' 回/s / I = '+fmt(s.I)+' A / J = '+s.J.toFixed(1)+' 個/s / 発熱 '+fmt(s.heat)+' W / '+s.mode;}
export function atpDevice(s){
 const sign=Math.sign(s.f),arrow=sign>0?'M43 37V105l-6-9m6 9 6-9':sign<0?'M43 105V37l-6 9m6-9 6 9':'M37 71H49',rot=sign>0?'M151 111Q174 89 197 111l-10-2m10 2-3-10':sign<0?'M197 111Q174 89 151 111l10-2m-10 2 3-10':'M164 111H184',chem=sign>0?'ATP 合成':sign<0?'ATP 分解':'正味反応なし';
 return '<svg viewBox="0 0 340 210" role="img" aria-label="膜内回転環、共通軸、反応部と正味のイオン流・回転方向"><g stroke="#344658" stroke-width="1.8" fill="none"><path d="M10 43H330M10 91H330" stroke="#8096a5"/><rect x="127" y="43" width="94" height="48" rx="8" fill="#dcebf2"/><ellipse cx="174" cy="47" rx="47" ry="10" fill="#b6d8e8"/><rect x="221" y="43" width="30" height="48" rx="4" fill="#e6e9ed"/><path d="M230 43V61H220M240 91V76H220" stroke="#236b99" stroke-width="3"/><path d="M174 91V142" stroke="#a64b21" stroke-width="9"/><path d="M245 91V155H224" stroke-width="5"/><rect x="119" y="130" width="105" height="55" rx="20" fill="#f1e5ce"/><circle cx="142" cy="161" r="8" fill="#f9f4e9"/><circle cx="174" cy="169" r="8" fill="#f9f4e9"/><circle cx="201" cy="161" r="8" fill="#f9f4e9"/><path data-atp-flow d="'+arrow+'" stroke="#236b99" stroke-width="2.8"/><path data-atp-rotation d="'+rot+'" stroke="#a64b21" stroke-width="2.5"/></g><g font-size="12" fill="#263746"><text x="10" y="23">領域 A</text><text x="10" y="124">領域 B</text><text x="56" y="69">H⁺</text><text x="174" y="23" text-anchor="middle">F₀ 回転環</text><text x="258" y="68">固定部</text><text x="258" y="151">固定支柱</text><text x="174" y="204" text-anchor="middle">F₁：'+chem+'</text><text x="202" y="119">共通軸</text></g></svg>';
}
export function atpGraph(s){
 const X=x=>42+124*x,Y=x=>92-65*(x-1);
 return '<svg viewBox="0 0 320 190" role="img" aria-label="符号付き回転数は電位差比1でゼロになる直線"><g stroke="#344658" stroke-width="1.5" fill="none"><path d="M42 12V171M33 92H305"/><path d="M42 157L290 27" stroke="#236b99" stroke-width="2.5"/><path d="M166 92V165" stroke="#aab6c1" stroke-dasharray="4 4"/></g><circle data-atp-point cx="'+X(s.x)+'" cy="'+Y(s.x)+'" r="5" fill="#a64b21" stroke="white"/><g font-size="12" fill="#263746"><text x="6" y="13">f/f₀</text><text x="22" y="31">1</text><text x="17" y="161">−1</text><text x="27" y="106">0</text><text x="162" y="106">1</text><text x="286" y="106">2</text><text x="270" y="125">U/U₀</text></g></svg>';
}
export function atpAnimation(a){
 const p=atpParams(a.params),s=atpState(p,1.2);
 return '<section class="animation" data-animation-kind="atp-rotary-motor" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="分子モーターの電位差と回転方向"><h4>電位差と回転方向</h4><div data-atp-device>'+atpDevice(s)+'</div><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">初期値</button><label class="slider-label">電位差比 U/U₀ <input data-time type="range" min="0" max="2" step="0.01" value="1.2"></label><button data-atp-stop type="button">境界</button><button data-atp-reverse type="button">逆回転</button></div><output data-state aria-live="off">'+esc(atpOutput(s))+'</output><figure><div data-atp-graph>'+atpGraph(s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><p>'+esc(a.learningGoal)+'</p></section>';
}
