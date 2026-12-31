export function rotorParams(p){
 for(const k of ['L','a','Bc','omega','R'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(!(p.a<p.L))throw new RangeError('boundary');
 return {...p,A:p.omega*p.Bc*p.a*p.a/2,C:p.omega*p.Bc*p.a*(p.L-p.a)};
}
export function rotorState(p,lambda,x){
 if(!Number.isFinite(lambda)||lambda< -1||lambda>1||!Number.isFinite(x)||x<0||x>1)throw new RangeError('state');
 const raw=p.A+p.C*lambda,V=Math.abs(raw)<1e-14*Math.max(p.A,p.C)?0:raw,I=V/p.R,P=V*I,W=P*2*Math.PI/p.omega;
 return {lambda,x,theta:2*Math.PI*x,V,I,P,W,torque:-P/p.omega};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function rotorOutput(s){return '角度 '+Math.round(s.theta*180/Math.PI)+'° ／ 電圧 '+s.V.toFixed(3)+' V ／ 電流 '+s.I.toFixed(3)+' A ／ 1回転の仕事 '+(s.W*1000).toFixed(2)+' mJ'+(s.I===0?' ／ 電流ゼロ':'');}
export function rotorMotion(p,s){
 const cx=132,cy=94,rr=65,a=rr*p.a/p.L,ux=Math.cos(s.theta),uy=-Math.sin(s.theta),x=cx+rr*ux,y=cy+rr*uy;
 const pt=r=>[cx+r*ux,cy+r*uy],sign=Math.sign(s.I),tip=pt(sign>0?47:19),tail=pt(sign>0?19:47);
 const head1=[tip[0]-sign*ux*8+uy*4,tip[1]-sign*uy*8-ux*4],head2=[tip[0]-sign*ux*8-uy*4,tip[1]-sign*uy*8+ux*4];
 const arrow=sign?'<path d="M'+tail.join(' ')+'L'+tip.join(' ')+'L'+head1.join(' ')+'M'+tip.join(' ')+'L'+head2.join(' ')+'" fill="none" stroke="#a54f22" stroke-width="2.5"/>':'';
 return '<svg viewBox="0 0 380 200" role="img" aria-label="回転導体棒、円形導線、外側の磁場と電流方向"><circle cx="132" cy="94" r="65" fill="'+(s.lambda<0?'#fae0dc':s.lambda>0?'#faedda':'#f0f0f0')+'" stroke="#344755" stroke-width="3"/><circle cx="132" cy="94" r="'+a+'" fill="#deebf4" stroke="#60717e" stroke-dasharray="3 3"/><path d="M132 94V175H160" stroke="#60717e" stroke-dasharray="4 3" fill="none"/><rect x="160" y="169" width="42" height="12" fill="white" stroke="#344755"/><path d="M202 175H225V94H197" stroke="#344755" fill="none"/><path d="M132 94L'+x+' '+y+'" stroke="#195f99" stroke-width="4"/>'+arrow+'<circle cx="132" cy="94" r="4"/><circle cx="197" cy="94" r="3"/><text x="119" y="87" font-size="13">O</text><text x="202" y="87" font-size="13">P</text><text x="177" y="165" class="svg-math-label" font-style="italic" font-family="Times New Roman,serif" font-size="14">R</text><g font-size="13" fill="#263746"><text x="250" y="35">内側：手前向き</text><text x="250" y="58">外側：'+(s.lambda<0?'奥向き':s.lambda>0?'手前向き':'ゼロ')+'</text><text x="250" y="85">電流：'+(s.I>0?'外向き':s.I<0?'内向き':'ゼロ')+'</text><text x="250" y="113">回転：反時計回り</text><text x="20" y="194">破線は軸の下の配線</text></g></svg>';
}
export function rotorGraph(p,s){
 const max=p.A+p.C,X=x=>48+292*(x+1)/2,Y=v=>103-76*v/max;
 return '<svg viewBox="0 0 380 212" role="img" aria-label="外側磁場係数と符号付き電位のグラフ"><path d="M48 20V185M48 103H350M194 20V185" stroke="#7c8e9b" fill="none"/><path d="M48 '+Y(p.A-p.C)+'L340 '+Y(p.A+p.C)+'" stroke="#195f99" stroke-width="2.7" fill="none"/><circle cx="'+X(s.lambda)+'" cy="'+Y(s.V)+'" r="4" fill="#a54f22"/><g font-size="13" fill="#263746"><text x="48" y="15">電位 [V]</text><text x="42" y="107" text-anchor="end">0</text><text x="42" y="31" text-anchor="end">'+max.toFixed(2)+'</text><text x="48" y="199" text-anchor="middle">−1</text><text x="194" y="199" text-anchor="middle">0</text><text x="340" y="199" text-anchor="middle">1</text><text x="350" y="118" class="svg-math-label" font-style="italic" font-family="Times New Roman,serif">λ</text></g></svg>';
}
export function rotorAnimation(a){
 const p=rotorParams(a.params),s=rotorState(p,1,0);
 return '<section class="animation animation-focus" data-animation-kind="em-050" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>回転と電圧の符号</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+rotorMotion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">回転位相 <input type="range" data-time min="0" max="1" step="0.01" value="0"></label><label class="slider-label">外側磁場係数 λ <input type="range" data-lambda min="-1" max="1" step="0.05" value="1"></label></div><output data-state aria-live="off">'+esc(rotorOutput(s))+'</output><figure class="animation-graph"><div data-graph>'+rotorGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
