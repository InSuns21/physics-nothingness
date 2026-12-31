export function params(p){
  for(const key of ['m','k','L','g','muD','muS','duration'])if(!Number.isFinite(p[key])||p[key]<=0)throw new RangeError(key);
  const F=3*p.m*p.g*p.muD,a=F/(p.k*p.L);
  if(!(a>.5&&a<1&&p.muS>=p.muD&&3*p.m*p.g*p.muS>=p.k*p.L))throw new RangeError('friction range');
  if(!Number.isFinite(p.E)||p.E<0||p.E>limits(p).EO)throw new RangeError('E');
  return p;
}
export function limits(p){
  const F=3*p.m*p.g*p.muD,unit=p.k*p.L*p.L,a=F/(p.k*p.L),E0=2*F*p.L/3;
  return {F,unit,a,E0,EP:E0+1.5*unit*(.5+a),EO:E0+3*unit*a};
}
export function trial(p,E=p.E){
  params(p);const {F,unit,a,E0,EP,EO}=limits(p);
  if(!Number.isFinite(E)||E<0||E>EO)throw new RangeError('E');
  const w=Math.sqrt(p.k/(3*p.m)),b=p.muD*p.g,u=Math.sqrt(E/p.m),c=Math.sqrt(Math.max(0,(E-E0)/p.m)),tc=E<=E0?u/b:2*p.L/(u+c);
  const K=Math.max(0,2*(E-E0)/3),q=K/unit,s=Math.sqrt(2*q);
  if(E<=E0)return {E,E0,EP,EO,w,b,u,tc,K,q,total:tc,final:0,max:0,phase:'no-collision'};
  const R=Math.hypot(a,s),phi=Math.atan2(a,s),left=Math.PI/w,turn=Math.atan2(s,a);
  if(E<=EP){
    const final=p.L*(-a+R);
    return {E,E0,EP,EO,w,b,u,tc,K,q,s,a,R,phi,left,turn,total:tc+left+turn/w,final,max:final,phase:'outward-stop'};
  }
  const cross=Math.asin(Math.min(1,(1+a)/R))-phi,vp=Math.sqrt(Math.max(0,2*(q-a-.5))),outside=2*Math.atan(vp),back=Math.PI-Math.atan2(vp,1-a);
  const final=E===EO?0:p.L*(a-Math.hypot(1-a,vp));
  return {E,E0,EP,EO,w,b,u,tc,K,q,s,a,R,phi,left,cross,vp,outside,back,total:tc+left+(cross+outside+back)/w,final,max:p.L*Math.hypot(1,vp),phase:'return-stop'};
}
export function state(p,f,E=p.E){
  if(!Number.isFinite(f)||f<0||f>1)throw new RangeError('time fraction');
  const tr=trial(p,E),t=f*tr.total,{tc,w,b,u,K,s,a,phase}=tr;
  let xA=0,xB=p.L,v=0,merged=false,stage='入射',distance=0,collisionLoss=0;
  if(phase==='no-collision'||t<tc){
    const d=Math.min(p.L,u*t-.5*b*t*t);
    xB=p.L-d;v=f===1?0:Math.min(0,-u+b*t);
    if(f===1)stage='衝突なし';
    return {...tr,t,xA,xB,v,merged,stage,heat:2*p.m*b*d,collisionLoss,mechanical:p.m*v*v};
  }
  merged=true;collisionLoss=(E-tr.E0)/3;
  let theta=(t-tc)*w,y=0,dy=0;
  if(f===1){y=tr.final/p.L;dy=0;stage='停止';distance=phase==='outward-stop'?tr.final:2*p.L-tr.final;}
  else if(theta<Math.PI){y=-s*Math.sin(theta);dy=-s*Math.cos(theta);stage='左側の単振動';}
  else{
    theta-=Math.PI;
    if(phase==='outward-stop'||theta<tr.cross){
      y=-a+a*Math.cos(theta)+s*Math.sin(theta);dy=-a*Math.sin(theta)+s*Math.cos(theta);distance=p.L*y;stage='粗い床・往路';
    }else{
      theta-=tr.cross;
      if(theta<tr.outside){y=Math.cos(theta)+tr.vp*Math.sin(theta);dy=-Math.sin(theta)+tr.vp*Math.cos(theta);distance=p.L;stage='Pの右側';}
      else{theta-=tr.outside;y=a+(1-a)*Math.cos(theta)-tr.vp*Math.sin(theta);dy=-(1-a)*Math.sin(theta)-tr.vp*Math.cos(theta);distance=p.L*(2-y);stage='粗い床・復路';}
    }
  }
  xA=xB=p.L*y;v=p.L*w*dy;
  const heat=tr.E0+3*p.m*b*distance,mechanical=.5*3*p.m*v*v+.5*p.k*xA*xA;
  return {...tr,t,xA,xB,v,merged,stage,heat,collisionLoss,mechanical};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function output(s){return s.stage+' ／ 時刻 '+s.t.toFixed(2)+' s ／ A位置 '+s.xA.toFixed(3)+' m ／ 最終停止位置 '+s.final.toFixed(3)+' m';}
export function motion(p,s){
  const O=225,scale=90/p.L,X=x=>O+scale*x,A=X(s.xA),B=X(s.xB),end=A-(s.merged?15:11);
  const spring=Array.from({length:20},(_,i)=>'L'+(15+(end-23)*(i+1)/21).toFixed(2)+' '+(i%2?76:60)).join(' ');
  const rough=Array.from({length:11},(_,i)=>'M'+(O+i*9)+' 99l-7 9').join(' ');
  return '<svg viewBox="0 0 420 145" role="img" aria-label="壁固定ばねと二物体、粗い床。点の位置を箱で模式表示"><path d="M10 28V98H410" fill="none" stroke="#526575" stroke-width="2"/><path d="'+rough+'" stroke="#526575"/><path d="M10 68H15 '+spring+' L'+end+' 68" stroke="#526575" stroke-width="2" fill="none"/><rect x="'+end+'" y="48" width="'+(s.merged?30:22)+'" height="50" fill="#dbeafe" stroke="#195f99"/>'+(s.merged?'<rect x="'+A+'" y="48" width="15" height="50" fill="#f3dfcb" stroke="#a4521c"/>':'<rect x="'+Math.max(A+11,B-11)+'" y="48" width="22" height="50" fill="#f3dfcb" stroke="#a4521c"/>')+'<g font-size="13"><text x="'+(A-11)+'" y="41">'+(s.merged?'AB':'A')+'</text>'+(!s.merged?'<text x="'+Math.max(A+16,B-5)+'" y="41">B</text>':'')+'<text x="'+(O-5)+'" y="121">O</text><text x="'+(O+85)+'" y="121">P</text><text x="'+(O+16)+'" y="138">粗い床</text><text x="350" y="116">滑らか</text><text x="36" y="116">滑らか</text></g></svg>';
}
export function graph(p,s){
  const l=limits(p),X=e=>42+345*e/l.EO,Y=y=>158-120*y/p.L;
  const path=(lo,hi,fn)=>Array.from({length:81},(_,i)=>{const e=lo+(hi-lo)*i/80;return(i?'L':'M')+X(e).toFixed(2)+' '+Y(fn(e)).toFixed(2)}).join(' ');
  const q=e=>2*(e-l.E0)/(3*l.unit),out=e=>p.L*(-l.a+Math.sqrt(l.a*l.a+2*q(e))),back=e=>p.L*(l.a-Math.sqrt(Math.max(0,l.a*l.a+2*q(e)-4*l.a)));
  return '<svg viewBox="0 0 430 205" role="img" aria-label="入射エネルギーと最終停止位置。Pで停止する境界に不連続がある"><path d="M42 22V158H406" stroke="#526575" fill="none"/><path d="M42 158H'+X(l.E0)+' '+path(l.E0,l.EP,out)+' '+path(l.EP,l.EO,back)+'" stroke="#195f99" stroke-width="2.5" fill="none"/><circle cx="'+X(l.EP)+'" cy="'+Y(p.L)+'" r="4" fill="#195f99"/><circle cx="'+X(l.EP)+'" cy="'+Y(p.L*(2*l.a-1))+'" r="4" fill="white" stroke="#195f99" stroke-width="2"/><circle cx="'+X(s.E)+'" cy="'+Y(s.final)+'" r="5" fill="#a4521c"/><g font-size="12"><text x="5" y="16"><tspan class="svg-math-label">x</tspan><tspan baseline-shift="sub" font-size="75%" class="svg-math-upright">f</tspan> (m)</text><text x="28" y="42">'+p.L+'</text><text x="28" y="162">0</text><text x="'+(X(l.E0)-10)+'" y="177">'+l.E0.toFixed(0)+'</text><text x="'+(X(l.EP)-12)+'" y="177">'+l.EP.toFixed(0)+'</text><text x="'+(X(l.EO)-8)+'" y="177">'+l.EO.toFixed(0)+'</text><text x="365" y="194"><tspan class="svg-math-label">E</tspan> (J)</text></g></svg>';
}
export function animation(a){
  const p=params(a.params),s=state(p,0),l=limits(p);
  return '<section class="animation animation-focus" data-animation-kind="shm-112" data-animation="'+esc(JSON.stringify(p))+'"><h4>入射エネルギーと停止位置</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+motion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>リセット</button><label class="slider-label">運動の進行 <input type="range" data-time min="0" max="1" step="0.001" value="0"></label><label class="slider-label">入射エネルギー (J) <input type="range" data-energy min="0" max="'+l.EO+'" step="0.25" value="'+p.E+'"></label></div><output data-state aria-live="off">'+esc(output(s))+'</output><p data-energy-value>'+p.E+' J</p><figure class="animation-graph"><div data-graph>'+graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
