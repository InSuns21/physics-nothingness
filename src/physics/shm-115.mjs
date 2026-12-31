export function params(p){
 for(const k of ['m','M','p','k','g','L','V','theta'])if(!Number.isFinite(p[k])||p[k]<=0)throw RangeError(k);
 if(p.theta>=45||p.M<.5||p.M>1.5)throw RangeError('animation range');
 return p;
}
export function state(p,f,M=p.M){
 params(p);if(!Number.isFinite(f)||f<0||f>1||M<.5||M>1.5)throw RangeError('state');
 const c=Math.cos(p.theta*Math.PI/180),s=Math.sin(p.theta*Math.PI/180),B=M+p.m,D=M+p.m*s*s,mu=p.m*D/B,U=2*p.p*p.V/(p.p+D),v=(p.p-D)*p.V/(p.p+D),omega=Math.sqrt(p.k/mu),T=2*Math.PI/omega,t=f*T,A=U*c/omega,q=-A*Math.sin(2*Math.PI*f),w=-U*c*Math.cos(2*Math.PI*f),mean=D*U/B,u=mean-p.m*c*w/B,X=mean*t-p.m*c*q/B,a=p.m*c*omega**2*q/B,N=p.m*(p.g*c+a*s),min=U*(D-p.m*c*c)/B;
 return {M,c,s,B,D,mu,U,v,omega,T,t,A,q,w,mean,u,X,N,min};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function output(s){return '時刻 '+s.t.toFixed(2)+' s ／ 台速度 '+s.u.toFixed(3)+' m/s ／ 最小速度 '+s.min.toFixed(3)+' m/s ／ '+(s.min< -1e-10?'逆走あり':Math.abs(s.min)<1e-10?'限界：一瞬停止':'逆走なし');}
export function motion(p,s){
 const Lpx=245,scale=Lpx/p.L,x0=95+scale*s.X,y0=160-Lpx*s.s,dx=Lpx*s.c,dy=Lpx*s.s;
 const at=(l,n=0)=>[x0+scale*l*s.c+n*s.s,y0+scale*l*s.s-n*s.c],A=at(p.L/4,9),B=at(p.L/2+s.q,9),end=[B[0]-9*s.c,B[1]-9*s.s];
 const path='M'+A.join(' ')+' '+Array.from({length:14},(_,i)=>{const f=(i+1)/15,n=i%2?4:-4;return 'L'+(A[0]+f*(end[0]-A[0])+n*s.s)+' '+(A[1]+f*(end[1]-A[1])-n*s.c);}).join(' ')+' L'+end.join(' ');
 const bx=95-15+scale*s.v*s.t;
 return '<svg viewBox="0 0 420 186" role="img" aria-label="三角台が並進し、小球が斜面に沿って振動する模式図"><path d="M'+x0+' '+y0+'L'+(x0+dx)+' 160H'+x0+'Z" fill="#dae5ed" stroke="#526575" stroke-width="2"/><g fill="#526575"><path d="M'+(x0+10)+' 160a6 6 0 0 0 12 0Z"/><path d="M'+(x0+dx-22)+' 160a6 6 0 0 0 12 0Z"/></g><path d="M0 166H420" stroke="#526575" stroke-width="2"/><path d="'+path+'" stroke="#526575" stroke-width="2" fill="none"/><path d="M'+at(p.L/4).join(' ')+'L'+A.join(' ')+'" stroke="#526575" stroke-width="2"/><circle cx="'+B[0]+'" cy="'+B[1]+'" r="9" fill="#195f99"/><rect x="'+bx+'" y="151" width="15" height="15" fill="#ad6b3c"/><text x="'+(x0+70)+'" y="145" class="svg-math-label">M</text><text x="'+(B[0]+13)+'" y="'+(B[1]-8)+'" class="svg-math-label">m</text><text x="12" y="182" font-size="11">衝突直後からの変位・球は模式表示</text></svg>';
}
export function graph(p,s,f){
 const px=f=>48+320*f,py=u=>128-150*u/.6;
 const line=Array.from({length:101},(_,i)=>(i?'L':'M')+px(i/100)+' '+py(state(p,i/100,s.M).u)).join(' ');
 return '<svg viewBox="0 0 400 183" role="img" aria-label="台の速度と時間の余弦曲線、ゼロ線と平均線"><g stroke="#526575" fill="none"><path d="M48 12V162M48 128H378"/><path d="M48 '+py(s.mean)+'H368" stroke-dasharray="4 4"/><path d="'+line+'" stroke="#195f99" stroke-width="3"/></g><circle cx="'+px(f)+'" cy="'+py(s.u)+'" r="4" fill="#195f99"/><text x="15" y="16" class="svg-math-label">u</text><text x="30" y="132">0</text><text x="51" y="177">0</text><text x="324" y="177">'+s.T.toFixed(2)+' s</text><text x="376" y="132" class="svg-math-label">t</text></svg>';
}
export function animation(a){const p=params(a.params),s=state(p,0);return '<section class="animation animation-focus" data-animation-kind="shm-115" data-animation="'+esc(JSON.stringify(p))+'"><h4>衝突後の逆走</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+motion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>リセット</button><label>時刻 <input type="range" data-time min="0" max="1" step="0.001" value="0"></label><label>台の質量 (kg) <input type="range" data-mass min="0.5" max="1.5" step="0.1" value="'+p.M+'"></label></div><output data-state aria-live="off">'+esc(output(s))+'</output><figure class="animation-graph"><div data-graph>'+graph(p,s,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';}
