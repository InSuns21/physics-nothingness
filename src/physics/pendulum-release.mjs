// Two point masses, one light inextensible string; release changes only the support.
const stepSize=0.001;
function advance(theta,w,h,k){
  const a=q=>-k*Math.sin(q);
  const k1=w,l1=a(theta);
  const k2=w+h*l1/2,l2=a(theta+h*k1/2);
  const k3=w+h*l2/2,l3=a(theta+h*k2/2);
  const k4=w+h*l3,l4=a(theta+h*k3);
  return [theta+h*(k1+2*k2+2*k3+k4)/6,w+h*(l1+2*l2+2*l3+l4)/6];
}
export function releaseParams(raw){
  for(const key of ['m1','m2','L','g','H','afterDuration'])if(!Number.isFinite(raw[key])||raw[key]<=0)throw new RangeError(key);
  const {m1,m2,L,g,H,afterDuration}=raw,M=m1+m2,r1=m2*L/M,r2=m1*L/M,v=Math.sqrt(2*g*L),omega=v/L,V=m2*v/M;
  if(H<=L||H-r1-g*afterDuration**2/2-Math.max(r1,r2)<=0)throw new RangeError('floor clearance');
  const k=g/L,trace=[{t:0,theta:-Math.PI/2,w:0}];
  let theta=-Math.PI/2,w=0,releaseTime;
  // Integrate the fixed phase with RK4; locate the first bottom crossing within the final step.
  for(let i=0;i<200000;i++){
    const t=i*stepSize,[q,z]=advance(theta,w,stepSize,k);
    if(q>=0){
      let lo=0,hi=stepSize;
      for(let j=0;j<45;j++){
        const mid=(lo+hi)/2;
        if(advance(theta,w,mid,k)[0]>=0)hi=mid;else lo=mid;
      }
      releaseTime=t+(lo+hi)/2;
      // The exact bottom speed from energy conservation anchors both phases.
      trace.push({t:releaseTime,theta:0,w:omega});
      break;
    }
    theta=q;w=z;trace.push({t:(i+1)*stepSize,theta,w});
  }
  if(!Number.isFinite(releaseTime))throw new RangeError('bottom not reached');
  return {...raw,M,r1,r2,v,omega,V,Tbefore:3*m2*g,Tafter:m1*r1*omega**2,releaseTime,total:releaseTime+afterDuration,trace};
}
export function releaseState(p,t){
  if(!Number.isFinite(t)||t<0||t>p.total)throw new RangeError('time');
  const {m1,m2,M,L,g,H,r1,r2,omega,V}=p;
  let x1,y1,x2,y2,vx1,vy1,vx2,vy2,T,theta;
  const after=t>=p.releaseTime,tau=t-p.releaseTime;
  if(!after){
    const sample=p.trace[Math.min(p.trace.length-2,Math.floor(t/stepSize))];
    const [q,w]=advance(sample.theta,sample.w,t-sample.t,g/L);
    theta=q;x1=0;y1=H;vx1=0;vy1=0;
    x2=L*Math.sin(q);y2=H-L*Math.cos(q);
    vx2=L*w*Math.cos(q);vy2=L*w*Math.sin(q);
    T=Math.max(0,m2*(g*Math.cos(q)+L*w*w));
  }else{
    theta=omega*tau;
    const X=V*tau,Y=H-r1-g*tau*tau/2,s=Math.sin(theta),c=Math.cos(theta);
    x1=X-r1*s;y1=Y+r1*c;x2=X+r2*s;y2=Y-r2*c;
    vx1=V-r1*omega*c;vy1=-g*tau-r1*omega*s;
    vx2=V+r2*omega*c;vy2=-g*tau+r2*omega*s;
    T=p.Tafter;
  }
  const xG=(m1*x1+m2*x2)/M,yG=(m1*y1+m2*y2)/M;
  const vxG=(m1*vx1+m2*vx2)/M,vyG=(m1*vy1+m2*vy2)/M;
  const E=(m1*(vx1*vx1+vy1*vy1)+m2*(vx2*vx2+vy2*vy2))/2+g*(m1*y1+m2*y2);
  return {t,tau,after,theta,x1,y1,x2,y2,vx1,vy1,vx2,vy2,xG,yG,vxG,vyG,T,E};
}
export function releaseOutput(s){
  return (s.after?'解除後':'固定中')+' / t = '+s.tau.toFixed(3)+' s / 張力 T = '+s.T.toFixed(2)+' N / 小球1の速さ = '+Math.hypot(s.vx1,s.vy1).toFixed(2)+' m/s / 小球2の速さ = '+Math.hypot(s.vx2,s.vy2).toFixed(2)+' m/s / 重心 x = '+s.xG.toFixed(3)+' m, 高さ = '+s.yG.toFixed(3)+' m';
}
const n=x=>x.toFixed(3);
export function releaseGeometry(p,s){
  const scale=Math.min(260/p.H,310/(2*p.L+p.V*p.afterDuration));
  const origin=40+scale*p.L,floor=304;
  const X=x=>origin+scale*x,Y=y=>floor-scale*y;
  return {scale,origin,floor,X,Y,x1:X(s.x1),y1:Y(s.y1),x2:X(s.x2),y2:Y(s.y2),xG:X(s.xG),yG:Y(s.yG)};
}
export function releaseGraphic(p,t){
  const s=releaseState(p,t),d=releaseGeometry(p,s),{X,Y}=d;
  const fixed=Y(p.H),ox=X(0),ceiling=fixed-21;
  const cmPath=s.after&&s.tau>0?Array.from({length:32},(_,i)=>{
    const u=s.tau*i/31;return (i?'L':'M')+n(X(p.V*u))+' '+n(Y(p.H-p.r1-p.g*u*u/2));
  }).join(''):'';
  const motion='<svg viewBox="0 0 400 345" role="img" aria-label="固定解除前後の二球、糸と重心の軌跡。床と天井、固定点を表示。">'
    +'<path d="M12 '+n(ceiling)+'H388M12 '+d.floor+'H388" stroke="#435462" stroke-width="2" fill="none"/>'
    +'<path d="M'+n(ox)+' '+n(ceiling)+'V'+n(fixed-7)+'" stroke="#435462" stroke-width="3"/>'
    +(s.after?'<circle cx="'+n(ox)+'" cy="'+n(fixed)+'" r="3" fill="none" stroke="#64748b" stroke-dasharray="2 2"/>':'<path d="M'+n(ox-7)+' '+n(fixed-7)+'V'+n(fixed)+'H'+n(ox+7)+'V'+n(fixed-7)+'" stroke="#435462" stroke-width="2" fill="none"/>')
    +'<text x="389" y="'+n(ceiling-5)+'" text-anchor="end" font-size="12">天井（模式）</text><text x="388" y="325" text-anchor="end" font-size="13">床</text>'
    +(cmPath?'<path d="'+cmPath+'" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 4" fill="none"/>':'')
    +'<path data-release-string d="M'+n(d.x1)+' '+n(d.y1)+'L'+n(d.x2)+' '+n(d.y2)+'" stroke="#435462" stroke-width="2" fill="none"/>'
    +'<circle data-release-m1 cx="'+n(d.x1)+'" cy="'+n(d.y1)+'" r="7" fill="#dde9f3" stroke="#435462" stroke-width="2"/>'
    +'<circle data-release-m2 cx="'+n(d.x2)+'" cy="'+n(d.y2)+'" r="7" fill="#ecd5b5" stroke="#435462" stroke-width="2"/>'
    +'<circle data-release-center cx="'+n(d.xG)+'" cy="'+n(d.yG)+'" r="3.5" fill="#293941" stroke="white" stroke-width=".8"/>'
    +'<g font-size="12"><circle cx="22" cy="331" r="5" fill="#dde9f3" stroke="#435462"/><text x="32" y="335">小球1</text><circle cx="108" cy="331" r="5" fill="#ecd5b5" stroke="#435462"/><text x="118" y="335">小球2</text><circle cx="194" cy="331" r="3.5" fill="#293941"/><text x="204" y="335">重心</text></g></svg>';
  const x=u=>48+315*u/p.total,y=T=>125-93*T/p.Tbefore;
  const prePath=Array.from({length:81},(_,i)=>{
    const u=p.releaseTime*i/80,T=i===80?p.Tbefore:releaseState(p,u).T;
    return (i?'L':'M')+n(x(u))+' '+n(y(T));
  }).join('');
  const xr=x(p.releaseTime);
  const graph='<svg viewBox="0 0 400 174" role="img" aria-label="張力の時間変化。固定解除直前と直後に不連続がある。">'
    +'<path d="M48 24V125H372" stroke="#435462" stroke-width="1.5" fill="none"/><text x="9" y="17" font-size="12">T (N)</text><text x="378" y="164" text-anchor="end" font-size="12">経過時間 (s)</text>'
    +'<g font-size="12" text-anchor="end"><text x="42" y="129">0</text><text x="42" y="'+n(y(p.Tbefore)+4)+'">'+p.Tbefore.toFixed(0)+'</text><text x="42" y="'+n(y(p.Tafter)+4)+'">'+p.Tafter.toFixed(1)+'</text></g>'
    +'<path d="M'+n(xr)+' 22V125" stroke="#64748b" stroke-dasharray="4 4"/>'
    +'<path d="'+prePath+'" stroke="#235b82" stroke-width="2.5" fill="none"/><path d="M'+n(xr)+' '+n(y(p.Tafter))+'H363" stroke="#9b4d19" stroke-width="2.5" fill="none"/>'
    +'<circle cx="'+n(xr)+'" cy="'+n(y(p.Tbefore))+'" r="4" fill="white" stroke="#235b82" stroke-width="2"/><circle cx="'+n(xr)+'" cy="'+n(y(p.Tafter))+'" r="4" fill="#9b4d19"/>'
    +'<path d="M'+n(x(t))+' 24V125" stroke="#8b949e" stroke-dasharray="2 3"/><circle data-release-tension cx="'+n(x(t))+'" cy="'+n(y(s.T))+'" r="4" fill="#293941" stroke="white"/>'
    +'<g font-size="12"><text x="48" y="142" text-anchor="middle">0</text><text x="'+n(xr)+'" y="142" text-anchor="middle">'+p.releaseTime.toFixed(3)+'</text><text x="'+n(xr)+'" y="156" text-anchor="middle">解除</text><text x="363" y="142" text-anchor="middle">'+p.total.toFixed(2)+'</text></g></svg>';
  return motion+graph;
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function releaseAnimation(a){
  const p=releaseParams(a.params);
  return '<section class="animation" data-animation-kind="pendulum-release" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="振り子の固定解除アニメーション"><h4>固定解除と重心の運動</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-release-graphic>'+releaseGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><button data-release type="button">解除直後</button><label class="slider-label">手を離してから（s） <input data-time type="range" min="0" max="'+p.total+'" step="any" value="0"></label></div><output data-state aria-live="off">'+esc(releaseOutput(releaseState(p,0)))+'</output></section>';
}
