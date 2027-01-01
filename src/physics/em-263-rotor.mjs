export function rotorParams(p){
 for(const k of ['theta0','a','g','B','L'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError('rotor '+k);
 if(p.theta0>0.3)throw new RangeError('small amplitude');
 return {...p};
}
export function rotorState(p,f){
 if(!Number.isFinite(f)||f<0||f>1)throw new RangeError('phase');
 const w=Math.sqrt(p.g/p.a),q=2*Math.PI*f,K=p.B*p.L*p.a*w,theta=p.theta0*Math.cos(q),u=-p.a*p.theta0*w*Math.sin(q);
 return {f,t:q/w,theta,u,ev:K*p.theta0*Math.sin(q),eh:K*p.theta0**2/2*Math.sin(2*q),nv:Math.sin(q),nh:Math.sin(2*q)};
}
export function rotorPower(B,L,a,w,R,C){
 const E=B*L*a*w,X=1/(w*C),I=E/Math.hypot(R,X);return {E,X,I,P:R*I**2/2};
}
export function rotorCurrent(m,g,B,L,theta){return m*g*Math.tan(theta)/(B*L);}
export function rotorDevice(p,s){
 const x=83+48*Math.sin(s.theta),y=66+48*Math.cos(s.theta),xp=164+201*s.f;
 const curve=n=>Array.from({length:161},(_,i)=>(i?'L':'M')+(164+201*i/160).toFixed(2)+' '+(83-38*Math.sin(n*2*Math.PI*i/160)).toFixed(2)).join(' ');
 return '<svg viewBox="0 0 385 165" role="img" aria-label="棒の断面位置と鉛直・水平磁場での規格化起電力"><g stroke="#475569" stroke-width="1.5" fill="none"><circle cx="83" cy="66" r="48" fill="#dbe7ef"/><path d="M83 66V114" stroke-dasharray="3 3"/><path data-rotor-arm d="M83 66L'+x+' '+y+'" stroke-width="2"/><circle cx="83" cy="66" r="3" fill="#475569"/><circle data-rotor-point cx="'+x+'" cy="'+y+'" r="5" fill="#475569"/><path d="M164 25V127M164 83H365"/><path d="M'+xp+' 25V127" stroke-dasharray="3 3" data-rotor-cursor/></g><path d="'+curve(1)+'" stroke="#28719b" stroke-width="2" fill="none"/><path d="'+curve(2)+'" stroke="#a34d30" stroke-width="2" stroke-dasharray="5 3" fill="none"/><circle data-rotor-v cx="'+xp+'" cy="'+(83-38*s.nv)+'" r="3" fill="#28719b"/><circle data-rotor-h cx="'+xp+'" cy="'+(83-38*s.nh)+'" r="3" fill="#a34d30"/><g font-size="11" fill="currentColor"><text x="83" y="14" text-anchor="middle">Q側から見る</text><text x="83" y="140" text-anchor="middle">棒の位置</text><text x="161" y="141">0</text><text x="350" y="141">T</text><text x="167" y="16">規格化起電力</text><text x="166" y="157" fill="#28719b">鉛直磁場</text><text x="269" y="157" fill="#a34d30">水平磁場</text></g></svg>';
}
export const rotorOutput=s=>'時間 '+s.t.toFixed(3)+' s / 角度 '+s.theta.toFixed(3)+' rad / 鉛直 '+(s.ev*1000).toFixed(2)+' mV / 水平 '+(s.eh*1000).toFixed(2)+' mV';
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function rotorAnimation(a){
 const p=rotorParams(a.params),s=rotorState(p,0);
 return '<section class="animation" data-animation-kind="em-263-rotor" data-animation="'+esc(JSON.stringify(p))+'" aria-label="棒の振動と起電力"><h4>振動と二方向の磁場</h4><div data-rotor-device>'+rotorDevice(p,s)+'</div><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時間（1往復） <input type="range" data-time min="0" max="400" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(rotorOutput(s))+'</output><p>'+esc(a.caption)+'</p><p>'+esc(a.learningGoal)+'</p></section>';
}
