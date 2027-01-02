// Angle parametrization integrates physical time; energies determine velocity exactly.
export function pendulumParams(p){
 for(const k of ['M','m','L','g','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(!(p.M>p.m)||!(p.c0>0&&p.c0<1)||!(p.e>0&&p.e<=1))throw new RangeError('mass ratio, initial angle or restitution');
 return p;
}
export function pendulumConstants(p){
 pendulumParams(p);const {M,m,L,g,c0,e}=p,k=m/(M+m),ca=2*c0/3,alpha=Math.acos(ca),theta0=Math.acos(c0),P=m*Math.sqrt(8*g*L*c0**3/27),V=P/(M+m),w=Math.sqrt(2*g*L*c0-P*P/(m*(M+m))),cb=e*e*w*w/(2*g*L),beta=Math.acos(cb);
 return {k,ca,alpha,theta0,P,V,w,cb,beta};
}
function speed(p,c,z,stage){
 const u2=stage===0?2*p.g*p.L*(p.c0-c):stage===1?(2*p.g*p.L*(p.c0-c)-z.P*z.P/(p.m*(p.M+p.m)))/(1-z.k*c*c):2*p.g*p.L*(z.cb-c)/(1-z.k*c*c);
 return (stage===2?-1:1)*Math.sqrt(Math.max(0,u2));
}
export function pendulumTrajectory(p){
 const z=pendulumConstants(p),rows=[[],[],[]];let t=0;const n=600;
 const angles=[q=>z.theta0+(z.alpha-z.theta0)*q*q,q=>z.alpha+(Math.PI/2-z.alpha)*q,q=>z.beta+(Math.PI/2-z.beta)*(1-q)**2];
 for(let stage=0;stage<3;stage++){
   const angle=angles[stage];rows[stage].push({t,theta:angle(0)});
   for(let i=1;i<=n;i++){
     const a=angle((i-1)/n),b=angle(i/n),mid=(a+b)/2,u=speed(p,Math.cos(mid),z,stage);
     t+=Math.abs(b-a)*p.L/Math.abs(u);
     rows[stage].push({t,theta:b});
   }
 }
 const release=rows[0].at(-1).t,bounce=rows[1].at(-1).t;
 return {p,z,rows,release,bounce,end:t};
}
export function pendulumState(tr,t){
 const {p,z,rows,release,bounce,end}=tr;
 if(!Number.isFinite(t)||t<0||t>end)throw new RangeError('time');
 const stage=t<release?0:t<bounce?1:2,rs=rows[stage];
 let lo=0,hi=rs.length-1;while(hi-lo>1){const mid=(lo+hi)>>1;if(rs[mid].t<=t)lo=mid;else hi=mid;}
 const a=rs[lo],b=rs[hi],theta=a.theta+(b.theta-a.theta)*(t-a.t)/(b.t-a.t),c=Math.cos(theta),s=Math.sin(theta);
 const u=t===end?0:speed(p,c,z,stage),vA=stage===0?0:z.V-z.k*c*u,xA=stage===0?0:Math.max(0,z.V*(t-release)+z.k*p.L*(Math.sin(z.alpha)-s)),xB=xA+p.L*s,yB=p.L*c,vBx=vA+c*u,vBy=-s*u;
 const energy=0.5*p.M*vA*vA+0.5*p.m*(vBx*vBx+vBy*vBy)+p.m*p.g*yB;
 return {t,stage,theta,xA,xB,yB,vA,vBx,vBy,energy,P:p.M*vA+p.m*vBx};
}
const f=x=>Math.abs(x)<1e-8?'0.00':x.toFixed(2);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function pendulumOutput(s){return ['壁に接触','離脱・下降','反発・上昇'][s.stage]+' ／ 時刻 '+f(s.t)+' s ／ 角度 '+f(s.theta*180/Math.PI)+'° ／ 水平運動量 '+f(s.P)+' kg·m/s ／ 力学的エネルギー '+f(s.energy)+' J';}
export function pendulumGraphic(tr,s){
 const {p}=tr,end=pendulumState(tr,tr.end),scale=Math.min(155/p.L,235/(end.xA+p.L+0.05)),X=x=>64+x*scale,Y=y=>202-y*scale;
 const ax=X(s.xA),bx=X(s.xB),by=Y(s.yB);
 return '<svg viewBox="0 0 380 250" role="img" aria-label="壁と床、可動支点A、軽い棒と小球Bの現在位置"><path d="M54 24V202H355" stroke="#435462" stroke-width="3" fill="none"/><rect x="'+(ax-10)+'" y="190" width="20" height="12" fill="#dde9f3" stroke="#435462"/><path d="M'+ax+' 202L'+bx+' '+by+'" stroke="#435462" stroke-width="3"/><circle cx="'+ax+'" cy="202" r="4" fill="#195f99"/><circle cx="'+bx+'" cy="'+by+'" r="7" fill="#ecd5b5" stroke="#435462"/><path d="M'+ax+' 202V'+(202-p.L*scale)+'" stroke="#84939f" stroke-dasharray="4 4"/><g font-size="14" fill="#263746"><text x="20" y="95">壁</text><text x="'+(ax-4)+'" y="225">A</text><text x="'+(bx+10)+'" y="'+(by-12)+'">B</text><text x="332" y="225">床</text></g></svg>';
}
export function pendulumAnimation(a){
 const tr=pendulumTrajectory(a.params),s=pendulumState(tr,0);
 return '<section class="animation animation-focus" data-animation-kind="inverted-pendulum-wall" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>壁からの離脱と床での反発</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-pendulum-graphic>'+pendulumGraphic(tr,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><button type="button" data-release>離脱時</button><button type="button" data-bounce>衝突直後</button><button type="button" data-apex>最高点</button><label class="slider-label">時刻 <input data-time type="range" min="0" max="1000" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(pendulumOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
