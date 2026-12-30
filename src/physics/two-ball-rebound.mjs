const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function twoBallParams(q){
 if(!['M','m','u','w','g','hA','hB','duration'].every(k=>Number.isFinite(q[k])&&q[k]>0)||q.w<=q.u||q.hB<=q.hA)throw RangeError('two-ball params');
 const a=Math.sqrt(2*q.g*q.hA),b=Math.sqrt(2*q.g*q.hB),V=a+q.m/q.M*(b+q.w),ef=V/q.u,eb=(b-a)/(V+q.w);
 if(!(ef>0&&ef<=1&&eb>0&&eb<=1))throw RangeError('restitution');
 const pre=q.u/q.g,apex=b/q.g,hold=0.1,loss=(q.M*V*V+q.m*q.w*q.w-q.M*a*a-q.m*b*b)/2;
 return {...q,a,b,V,ef,eb,pre,apex,hold,end:pre+hold+apex,loss};
}
export function twoBallState(p,s){
 if(!Number.isFinite(s)||s<0||s>p.end+1e-9)throw RangeError('state');
 if(s<p.pre-1e-10){const t=s-p.pre;return {t,stage:'落下',yA:-p.u*t-p.g*t*t/2,yB:-p.w*t-p.g*t*t/2,vA:-p.u-p.g*t,vB:-p.w-p.g*t};}
 if(s<p.pre+p.hold-1e-10)return {t:0,stage:'床反発直後',yA:0,yB:0,vA:p.V,vB:-p.w};
 const t=Math.min(p.apex,Math.max(0,s-p.pre-p.hold));let v=p.a,dt=t,yA=0,vA=0;
 // Lower ball can hit the floor again before B reaches its apex. Continue each ballistic flight.
 for(let n=0;n<100;n++){const flight=2*v/p.g;if(dt<flight-1e-10||p.ef===1&&dt<flight){yA=Math.max(0,v*dt-p.g*dt*dt/2);vA=v-p.g*dt;break;}dt=Math.max(0,dt-flight);v*=p.ef;if(v<1e-10)break;}
 return {t,stage:t===0?'球間反発直後':'反発後の運動',yA,vA,yB:p.b*t-p.g*t*t/2,vB:p.b-p.g*t};
}
export function twoBallOutput(p,s){const q=twoBallState(p,s);return q.stage+' / t = '+q.t.toFixed(2)+' s / A：'+q.vA.toFixed(2)+' m/s, '+q.yA.toFixed(3)+' m / B：'+q.vB.toFixed(2)+' m/s, '+q.yB.toFixed(3)+' m';}
export function twoBallGraphic(p,s){
 const q=twoBallState(p,s),f=x=>x.toFixed(2),floor=194,rA=13,rB=9,scale=140/Math.max(p.w*p.pre-p.g*p.pre*p.pre/2,p.hB,p.hA),a=floor-rA-scale*q.yA,b=floor-2*rA-rB-scale*q.yB;
 const arrow=(x,y,v,c)=>{if(Math.abs(v)<1e-8)return '<circle cx="'+x+'" cy="'+f(y)+'" r="2" fill="'+c+'"/>';const tip=y-6*v,dir=Math.sign(v);return '<path d="M'+x+' '+f(y)+'V'+f(tip)+'m-4 '+(dir*6)+' 4 '+(-dir*6)+' 4 '+(dir*6)+'" stroke="'+c+'" stroke-width="2" fill="none"/>';};
 return '<svg viewBox="0 0 340 220" role="img" aria-label="上下二球の位置と速度、各衝突時位置を基準とした高さ"><g stroke="#344658" fill="none"><path d="M22 194H318" stroke-width="2"/><path d="M22 181H318M22 159H318" stroke="#9aa7b2" stroke-dasharray="4 4"/></g><circle data-two-ball="A" cx="106" cy="'+f(a)+'" r="'+rA+'" fill="#b8d8ea" stroke="#344658"/><circle data-two-ball="B" cx="106" cy="'+f(b)+'" r="'+rB+'" fill="#ecd1a2" stroke="#344658"/>'+arrow(146,a,q.vA,'#24678b')+arrow(185,b,q.vB,'#a64b21')+'<g font-size="12" fill="#263746"><text x="128" y="211">床</text><text x="212" y="181">A 衝突位置</text><text x="212" y="156">B 衝突位置</text><text x="208" y="33">青：A の速度</text><text x="208" y="50">茶：B の速度</text><text x="208" y="67">最高点 A '+p.hA.toFixed(3)+' m</text><text x="208" y="84">最高点 B '+p.hB.toFixed(3)+' m</text></g></svg>';
}
export function twoBallAnimation(a){const p=twoBallParams(a.params);return '<section class="animation" data-animation-kind="two-ball-rebound" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="二球の鉛直衝突"><h4>二段階の反発</h4><figure><div data-two-ball-graphic>'+twoBallGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>初期状態</button><label class="slider-label">進行 <input data-time type="range" min="0" max="'+p.end+'" step="0.001" value="0"></label><button type="button" data-two-floor>床反発</button><button type="button" data-two-impact>球間反発</button><button type="button" data-two-apex>B最高点</button></div><output data-state aria-live="off">'+esc(twoBallOutput(p,0))+'</output><p>'+esc(a.learningGoal)+'</p></section>';}
