// Exact piecewise constant-acceleration model; both slips close, B sticks first.
export function opposedParams(p){
  for(const k of ['M','m','u','w','muA','muB','muS','g','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
  const fA=p.muA*p.m*p.g,fB=p.muB*p.m*p.g,aA=-fA/p.m,aB=fB/p.m,aC=(fA-fB)/p.M;
  if(!(aC>aA&&aB>aC))throw new RangeError('closing relative velocities');
  const t1=p.w/(aB-aC),ta=p.u/(aC-aA);
  if(!(t1<ta))throw new RangeError('B must stick first');
  const b=fA/(p.M+p.m),Fs=p.m*b;
  if(Fs>p.muS*p.m*p.g)throw new RangeError('static friction insufficient');
  const vA1=p.u+aA*t1,vC1=aC*t1,t2=t1+(vA1-vC1)/(b-aA),V=p.m*(p.u-p.w)/(p.M+2*p.m);
  if(p.duration<t2)throw new RangeError('duration');
  return {...p,fA,fB,aA,aB,aC,t1,ta,b,Fs,vA1,vC1,t2,V};
}
export function opposedState(p,t){
  if(!Number.isFinite(t)||t<0||t>p.duration)throw new RangeError('time');
  const z=Math.min(t,p.t1),s=Math.max(0,Math.min(t,p.t2)-p.t1),tail=Math.max(0,t-p.t2);
  const xA=p.u*z+p.aA*z*z/2+p.vA1*s+p.aA*s*s/2+p.V*tail;
  const xB=-p.w*z+p.aB*z*z/2+p.vC1*s+p.b*s*s/2+p.V*tail;
  const xC=p.aC*z*z/2+p.vC1*s+p.b*s*s/2+p.V*tail;
  const vA=t>=p.t2?p.V:p.u+p.aA*(z+s);
  const vB=t>=p.t2?p.V:t>=p.t1?p.vC1+p.b*s:-p.w+p.aB*z;
  const vC=t>=p.t2?p.V:p.aC*z+p.b*s;
  const dA=xA-xC,dB=xC-xB,Q=p.fA*dA+p.fB*dB;
  return {t,xA,xB,xC,vA,vB,vC,dA,dB,Q,phase:t<p.t1?1:t<p.t2?2:3,forceA:t<p.t2?-p.fA:0,forceB:t<p.t1?p.fB:t<p.t2?p.Fs:0};
}
const f=x=>Math.abs(x)<1e-10?'0.00':x.toFixed(2);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function opposedOutput(s){return '時刻 '+f(s.t)+' s ／ A '+f(s.vA)+' m/s ／ B '+f(s.vB)+' m/s ／ 台車 '+f(s.vC)+' m/s ／ '+['','両方滑る','B は静止摩擦で一体','全員同速'][s.phase]+' ／ A の摩擦 '+f(s.forceA)+' N ／ B の摩擦 '+f(s.forceB)+' N ／ 内部エネルギー増加 '+f(s.Q)+' J';}
export function opposedMotion(p,s){
  const end=opposedState(p,p.duration),scale=Math.min(45,145/(end.dA+1)),left=24+scale*s.xC,xa=left+32+scale*s.dA,xb=left+275-scale*s.dB;
  const arrow=(x,y,v)=>Math.abs(v)<1e-9?'': '<path d="M'+x+' '+y+'h'+(Math.sign(v)*18)+'l'+(-Math.sign(v)*5)+' -4m'+(Math.sign(v)*5)+' 4l'+(-Math.sign(v)*5)+' 4" fill="none" stroke="#263746" stroke-width="2"/>';
  return '<svg viewBox="0 0 400 160" role="img" aria-label="二つの平行ガイドの上を荷物が滑る台車の上面図"><rect data-deck x="'+left+'" y="25" width="320" height="115" rx="5" class="cart"/><rect x="'+(left+8)+'" y="34" width="304" height="46" fill="#f6f5ef" stroke="#64748b"/><rect x="'+(left+8)+'" y="86" width="304" height="46" fill="#f6f5ef" stroke="#64748b"/><rect data-load-a x="'+(xa-17)+'" y="41" width="34" height="30" fill="#bdd8ee" stroke="#263746"/><rect data-load-b x="'+(xb-17)+'" y="93" width="34" height="30" fill="#efd2aa" stroke="#263746"/><text x="'+xa+'" y="61" text-anchor="middle">A</text><text x="'+xb+'" y="113" text-anchor="middle">B</text>'+arrow(xa,76,s.forceA)+arrow(xb,128,s.forceB)+'<text x="12" y="18">上面図：矢印は荷物に働く摩擦の向き</text><text x="12" y="155">台車 M</text></svg>';
}
export function opposedGraph(p,s){
  const X=t=>52+315*t/p.duration,Y=v=>135-100*v/p.u,points=[0,p.t1,p.t2,p.duration];
  const path=(key,color,dash)=>'<polyline points="'+points.map(t=>X(t)+','+Y(opposedState(p,t)[key])).join(' ')+'" stroke="'+color+'" stroke-width="3" stroke-dasharray="'+dash+'" fill="none"/>';
  const dot=(key,color,r)=>'<circle cx="'+X(s.t)+'" cy="'+Y(s[key])+'" r="'+r+'" stroke="'+color+'" fill="white" stroke-width="2"/>';
  return '<svg viewBox="0 0 400 220" role="img" aria-label="A、B、台車の速度グラフと現在時刻"><path d="M52 22V176M52 135H378" class="line thin"/><path d="M'+X(p.t1)+' 22V176M'+X(p.t2)+' 22V176" stroke="#9ba5ae" stroke-dasharray="3 4"/><g font-size="12"><text x="4" y="14">v (m/s)</text><text x="27" y="39">'+p.u+'</text><text x="33" y="139">0</text><text x="27" y="'+(Y(-p.w)+4)+'">−'+p.w+'</text><text x="48" y="191">0</text><text x="'+X(p.t1)+'" y="191" text-anchor="middle">'+p.t1.toFixed(2)+'</text><text x="'+X(p.t2)+'" y="191" text-anchor="middle">'+p.t2.toFixed(2)+'</text><text x="367" y="207" text-anchor="end">t (s)</text></g>'+path('vA','#195f99','')+path('vB','#a64b21','7 4')+path('vC','#287b63','2 4')+'<path d="M'+X(s.t)+' 22V176" stroke="#64748b" stroke-dasharray="2 3"/>'+dot('vA','#195f99',4)+dot('vB','#a64b21',5)+dot('vC','#287b63',3)+'<g font-size="12"><text x="128" y="40" fill="#195f99">A</text><text x="60" y="174" fill="#a64b21">B</text><text x="160" y="155" fill="#287b63">B・台車</text></g></svg>';
}
export function opposedAnimation(a){
 const p=opposedParams(a.params),s=opposedState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="opposed-sliding-loads" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>摩擦の切替と速度の変化</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-opposed-motion>'+opposedMotion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時刻（s） <input data-time type="range" min="0" max="'+p.duration+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(opposedOutput(s))+'</output><figure class="animation-graph"><div data-opposed-graph>'+opposedGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
