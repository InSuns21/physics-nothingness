const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function pistonParams(p){
 if(!['m','M','g','h','L','r','p0','ell'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.M<=p.m||p.L<=p.r)throw RangeError('piston params');
 const S=Math.PI*p.r*p.r,P=p.p0+p.M*p.g/S,K=5*P*S/(3*p.ell),omega=Math.sqrt(K/p.M),flight=Math.sqrt(2*p.h/p.g),u=p.L/flight,w=p.g*flight,vp=-2*p.m*w/(p.M+p.m),vb=(p.M-p.m)*w/(p.M+p.m),A=-vp/omega,T=2*Math.PI/omega;
 if(A/p.ell>.02||p.r/u>=2*vb/p.g||3*T>=2*vb/p.g)throw RangeError('model requires small oscillation and no second contact in displayed interval');
 return {...p,S,P,K,omega,flight,u,w,vp,vb,A,T,end:flight+3*T};
}
export function pistonState(p,t){
 if(!Number.isFinite(t)||t<0||t>p.end+1e-9)throw RangeError('time');
 const s=t-p.flight;
 return s<0?{t,x:p.u*t,y:p.h-p.g*t*t/2,z:0,phase:'飛行'}:{t,x:p.L+p.u*s,y:p.vb*s-p.g*s*s/2,z:p.vp/p.omega*Math.sin(p.omega*s),phase:'衝突後'};
}
export function pistonOutput(p,t){const q=pistonState(p,t);return q.phase+' / t = '+t.toFixed(4)+' s / 小球の高さ = '+q.y.toFixed(3)+' m / ピストン変位 = '+(q.z*1000).toFixed(3)+' mm';}
export function pistonGraphic(p,t){
 const q=pistonState(p,t),f=x=>x.toFixed(2),X=x=>100+125*x/p.L,Y=y=>105-70*y/p.h,base=105,px=X(p.L),rad=125*p.r/p.L;
 const Z=125-27*q.z/p.A;
 return '<svg viewBox="0 0 450 205" role="img" aria-label="小球の飛行と衝突、拡大表示されたピストンの振動"><g fill="none" stroke="#334155" stroke-width="1.7"><path d="M12 '+f(Y(p.h))+'H100V105H'+f(px-rad)+'M'+f(px+rad)+' 105H335"/><path d="M'+f(px-rad)+' 105v38h'+f(2*rad)+'v-38"/><path d="M20 '+f(Y(p.h)-10)+'h12l6 -5 8 10 8 -10 8 10 8 -10 8 5h10"/><path d="M88 '+f(Y(p.h)-19)+'V'+f(Y(p.h))+'"/><path d="M'+f(px-rad)+' '+f(Y(q.z))+'h'+f(2*rad)+'" stroke-width="3"/><path d="M360 85V177H430V85"/><rect x="363" y="'+f(Z)+'" width="64" height="'+f(174-Z)+'" fill="#dbeafe" stroke="none"/><path d="M363 125H427" stroke-dasharray="4 4" stroke="#64748b"/><rect data-piston-plate x="363" y="'+f(Z)+'" width="64" height="5" fill="#94a3b8"/></g><circle data-piston-ball cx="'+f(X(q.x))+'" cy="'+f(Y(q.y))+'" r="4.5" fill="#24678b"/><g font-size="12" fill="#1e293b"><text x="130" y="20">崖端からの小球</text><text x="395" y="45" text-anchor="middle">変位拡大</text><text x="395" y="194" text-anchor="middle">気体</text><text x="225" y="159" text-anchor="middle">埋設円筒</text></g></svg>';
}
export function pistonAnimation(a){
 const p=pistonParams(a.params);
 return '<section class="animation" data-animation-kind="cliff-piston-129" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="崖と断熱ピストンの動き"><h4>射出から気体ばねの振動まで</h4><figure><div data-piston-graphic>'+pistonGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>初期状態</button><button type="button" data-impact>衝突時点</button><label class="slider-label">進行 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(pistonOutput(p,0))+'</output><p>'+esc(a.learningGoal)+'</p></section>';
}
