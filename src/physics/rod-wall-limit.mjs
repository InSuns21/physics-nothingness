export function rodParams(raw){
 if(!['M','m','g','theta','duration'].every(k=>Number.isFinite(raw[k])&&raw[k]>0)||raw.theta>=90||!Number.isFinite(raw.mu)||raw.mu<0)throw new RangeError('rod parameters');
 return {...raw,cot:1/Math.tan(raw.theta*Math.PI/180)};
}
export function rodState(p,u){
 if(!Number.isFinite(u)||u<0||u>1)throw new RangeError('load position');
 const N=(p.M+p.m)*p.g,F=p.g*(p.M/2+p.m*u)*p.cot,limit=p.mu*N,muMin=F/N;
 return {u,N,F,limit,muMin,stable:F<=limit+1e-9};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function rodOutput(s){return 's/L = '+s.u.toFixed(2)+' / 必要摩擦力 = '+s.F.toFixed(2)+' N / 上限 = '+s.limit.toFixed(2)+' N / 必要摩擦係数 = '+s.muMin.toFixed(3)+' / '+(s.stable?'静止可能':'静止不可');}
export function rodGraphic(p,s){
 const rad=p.theta*Math.PI/180,Ax=237,Ay=145,Bx=Ax-130*Math.cos(rad),By=Ay-130*Math.sin(rad),x=Ax+(Bx-Ax)*s.u,y=Ay+(By-Ay)*s.u,scale=240/Math.max(p.g*(p.M/2+p.m)*p.cot,s.limit,1);
 return '<svg viewBox="0 0 340 254" role="img" aria-label="棒の荷重位置と必要摩擦力・上限の比較"><path d="M'+Bx+' 12V145H315" stroke="#344658" stroke-width="2" fill="none"/><path d="M'+Ax+' '+Ay+'L'+Bx+' '+By+'" stroke="#236b99" stroke-width="5"/><circle data-rod-weight cx="'+x+'" cy="'+y+'" r="8" fill="#a64b21" stroke="white"/><g fill="#263746" font-size="13" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="'+(Ax+9)+'" y="159">A</text><text x="'+(Bx+7)+'" y="'+(By-9)+'">B</text><text x="20" y="174">必要摩擦力</text><text x="20" y="216">摩擦力上限</text></g><rect data-rod-force x="20" y="182" width="'+s.F*scale+'" height="15" fill="'+(s.stable?'#236b99':'#a64b21')+'"/><rect x="20" y="224" width="'+s.limit*scale+'" height="15" fill="#8795a0"/><g fill="#263746" font-size="12"><text x="280" y="194">'+s.F.toFixed(1)+' N</text><text x="280" y="236">'+s.limit.toFixed(1)+' N</text></g></svg>';
}
export function rodAnimation(a){
 const p=rodParams(a.params),s=rodState(p,.5);
 return '<section class="animation" data-animation-kind="rod-wall-limit" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="棒のおもり位置と静止条件"><h4>おもりの位置と摩擦の余裕</h4><figure><div data-rod-graphic>'+rodGraphic(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">中点</button><label class="slider-label">位置 s/L <input data-time type="range" min="0" max="1" step="0.001" value="0.5"></label><button data-rod-limit type="button">限界</button><button data-rod-end type="button">上端</button></div><output data-state aria-live="off">'+esc(rodOutput(s))+'</output><p>'+esc(a.learningGoal)+'</p></section>';
}
