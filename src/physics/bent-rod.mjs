export function bentParams(raw){
 if(!['M','m','a','b','g','duration','maxAngle'].every(k=>Number.isFinite(raw[k])&&raw[k]>0)||raw.maxAngle>=90)throw new RangeError('bent rod parameters');
 return {...raw,F0:raw.M*raw.g*raw.a/(2*raw.b)};
}
export function bentState(p,theta){
 if(!Number.isFinite(theta)||theta<0||theta>=90)throw new RangeError('rope angle');
 const rad=theta*Math.PI/180,c=Math.cos(rad),s=Math.sin(rad),T=p.F0/c,arm=p.b*c;
 return {theta,T,Rx:-p.F0,Ry:(p.M+p.m)*p.g-T*s,arm,torque:T*arm,xG:p.M*p.a/(2*(p.M+p.m)),yG:-p.m*p.b/(2*(p.M+p.m))};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function bentOutput(s){return 'θ = '+s.theta.toFixed(1)+'° / 張力 = '+s.T.toFixed(2)+' N / Rₓ = '+s.Rx.toFixed(2)+' N / Rᵧ = '+s.Ry.toFixed(2)+' N / 腕 = '+s.arm.toFixed(3)+' m / モーメント = '+s.torque.toFixed(2)+' N·m';}
export function bentGraphic(p,s){
 const OX=84,OY=38,k=Math.min(140/p.a,115/p.b),AX=OX+p.a*k,BY=OY+p.b*k,rad=s.theta*Math.PI/180,c=Math.cos(rad),sn=Math.sin(rad),len=Math.max(92,p.b*k+8),EX=OX+len*c,EY=BY-len*sn,QX=OX+p.b*k*sn*c,QY=BY-p.b*k*sn*sn;
 const f=n=>n.toFixed(3),arrowX=EX-9*c,arrowY=EY+9*sn;
 const path='M'+OX+' '+BY+'L'+f(EX)+' '+f(EY),armPath='M'+OX+' '+OY+'L'+f(QX)+' '+f(QY);
 return '<svg viewBox="0 0 340 210" role="img" aria-label="各棒の重心と糸の作用線、支点から作用線までの腕"><path d="M'+OX+' '+OY+'H'+AX+'M'+OX+' '+OY+'V'+BY+'" stroke="#236b99" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="'+OX+'" cy="'+OY+'" r="5" fill="white" stroke="#344658" stroke-width="2"/><g fill="#236b99" stroke="white"><circle cx="'+(OX+AX)/2+'" cy="'+OY+'" r="5"/><circle cx="'+OX+'" cy="'+(OY+BY)/2+'" r="5"/></g><path data-bent-arm d="'+armPath+'" stroke="#697986" stroke-dasharray="4 3" stroke-width="2" fill="none"/><path d="'+path+'M'+f(arrowX-5*sn)+' '+f(arrowY-5*c)+'L'+f(EX)+' '+f(EY)+'L'+f(arrowX+5*sn)+' '+f(arrowY+5*c)+'" stroke="#a64b21" stroke-width="2.5" fill="none"/><path d="M'+OX+' '+BY+'H'+(OX+45)+'" stroke="#697986" stroke-dasharray="3 3"/><circle data-bent-foot cx="'+f(QX)+'" cy="'+f(QY)+'" r="3" fill="#697986"/><g fill="#263746" font-size="13" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="66" y="24">O</text><text x="'+(AX+8)+'" y="43">A</text><text x="63" y="'+(BY+17)+'">B</text><text x="'+((OX+AX)/2)+'" y="24">G₁</text><text x="58" y="'+((OY+BY)/2)+'">G₂</text><text x="'+f(EX+7)+'" y="'+f(Math.max(15,EY))+'">T</text><text x="12" y="177">腕 = b cos θ</text><text x="12" y="195">θ = '+s.theta.toFixed(1)+'°（水平から）</text><text x="176" y="195">矢印は模式的</text></g></svg>';
}
export function bentAnimation(a){
 const p=bentParams(a.params),s=bentState(p,0);
 return '<section class="animation" data-animation-kind="bent-rod" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="糸の角度と静止条件"><h4>張力の腕と支点の反力</h4><figure><div data-bent-graphic>'+bentGraphic(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">初期状態</button><label class="slider-label">糸の角度 θ (°) <input data-time type="range" min="0" max="'+p.maxAngle+'" step="0.1" value="0"></label><button data-bent-sixty type="button">60°</button></div><output data-state aria-live="off">'+esc(bentOutput(s))+'</output><p>'+esc(a.learningGoal)+'</p></section>';
}
