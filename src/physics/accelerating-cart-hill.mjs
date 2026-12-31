// MEC-127. Position along the ramp is analytic; arc time is integrated from ds/v.
export function cartParams(p,n=512){
 const {r,g,theta,muS,muK,a,u2,phiT,duration}=p;
 if(![r,g,theta,muS,muK,a,u2,phiT,duration].every(Number.isFinite)||r<=0||g<=0||theta<=0||theta>=Math.PI/2||phiT<=0||phiT>=Math.PI/2||muK<0||muS<=muK||a<=0||u2<=0||duration<=0||!Number.isInteger(n)||n<16)throw new RangeError('cart hill params');
 const c=Math.cos(theta),h=Math.sin(theta),b=g*Math.tan(phiT/2),A=a*c-g*h-muK*(g*c+a*h),vq2=u2+2*g*r*(1-c),s=vq2/(2*A),delta=phiT/2,G=Math.hypot(g,b);
 if(a*c-g*h<=muS*(g*c+a*h)||A<=0||s>r*c/h||u2>g*r*(3*c-2)+1e-10||u2<=2*r*(G-g))throw new RangeError('cart hill unreachable');
 const tQ=Math.sqrt(2*s/A), v2=(phi,third)=>u2+2*r*(g*(1-Math.cos(phi))-(third?b*Math.sin(phi):0));
 const table=(start,end,third)=>{
  const step=(end-start)/n,times=[0],f=x=>r/Math.sqrt(v2(x,third));
  for(let i=0;i<n;i++){const x=start+i*step,y=x+step;times.push(times[i]+step*(f(x)+4*f((x+y)/2)+f(y))/6);}
  return {start,step,times,end:times[n],n};
 };
 const second=table(-theta,0,false),third=table(0,phiT,true),tR=tQ+second.end,end=tR+third.end;
 return {...p,A,b,s,vq2,delta,G,tQ,tR,end,second,third};
}
function angle(table,t){
 let lo=0,hi=table.n;
 while(hi-lo>1){const mid=(lo+hi)>>1;if(table.times[mid]<=t)lo=mid;else hi=mid;}
 const q=Math.min(1,Math.max(0,(t-table.times[lo])/(table.times[hi]-table.times[lo])));
 return table.start+table.step*(lo+q);
}
export function cartState(p,t){
 if(!Number.isFinite(t)||t<0||t>p.end+1e-9)throw new RangeError('cart hill time');
 const {r,g,a,b,theta,A,s,u2,tQ,tR,end}=p;
 if(Math.abs(t-tQ)<1e-12)t=tQ;if(Math.abs(t-tR)<1e-12)t=tR;
 const XQ=-a*tQ*tQ/2,UQ=-a*tQ,XR=XQ+UQ*(tR-tQ);
 let X,U,acc,x,y,v,N,phase,phi=null;
 if(t<tQ){const l=s-A*t*t/2;X=-a*t*t/2;U=-a*t;acc=-a;x=-r*Math.sin(theta)-l*Math.cos(theta);y=r*Math.cos(theta)-l*Math.sin(theta);v=A*t;N=Math.cos(theta)+(a/g)*Math.sin(theta);phase='斜面';}
 else {
  const third=t>=tR,dt=third?Math.min(end-tR,t-tR):t-tQ;
  phi=angle(third?p.third:p.second,dt);acc=third?b:0;X=third?XR+UQ*dt+b*dt*dt/2:XQ+UQ*dt;U=UQ+(third?b*dt:0);
  x=r*Math.sin(phi);y=r*Math.cos(phi);const v2=u2+2*r*(g*(1-Math.cos(phi))-(third?b*Math.sin(phi):0));v=Math.sqrt(v2);N=Math.cos(phi)+(third?b/g*Math.sin(phi):0)-v2/(g*r);phase=third?'右加速':'等速';
 }
 return {t,x,y,X,U,acc,v,N,phi,phase};
}
const f=x=>x.toFixed(2);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function cartOutput(p,q){
 const z=cartState(p,p.end*q);
 return 't = '+f(z.t)+' s / '+z.phase+' / 台車の加速度 '+f(z.acc)+' m/s² / 相対速さ '+f(z.v)+' m/s / N/(mg) = '+f(z.N)+' / 台車の地上位置 '+f(z.X)+' m';
}
export function cartDevice(p,q){
 const z=cartState(p,p.end*q),r=p.r,scale=95/r,X=x=>245+x*scale,Y=y=>149-y*scale,ox=X(0),fy=Y(0),Qx=X(-r*Math.sin(p.theta)),Qy=Y(r*Math.cos(p.theta)),left=X(-r/Math.sin(p.theta)),right=X(r),tx=X(r*Math.sin(p.phiT)),ty=Y(r*Math.cos(p.phiT));
 const sign=Math.sign(z.acc),arrow=sign===0?'':('<path d="M'+(sign>0?50:105)+' 23H'+(sign>0?105:50)+'m'+(sign>0?-8:8)+' -5l'+(sign>0?8:-8)+' 5l'+(sign>0?-8:8)+' 5" fill="none" stroke="#a64b21" stroke-width="2"/>');
 return '<svg viewBox="0 0 390 205" role="img" aria-label="台車に固定した斜面と円弧を小物体が移動する。台車座標系。"><rect x="25" y="'+fy+'" width="340" height="27" fill="#e4edf3" stroke="#344454" stroke-width="2"/><circle cx="65" cy="186" r="10" fill="white" stroke="#344454"/><circle cx="325" cy="186" r="10" fill="white" stroke="#344454"/><path d="M10 196H380" stroke="#344454"/><path d="M'+f(left)+' '+fy+'L'+f(Qx)+' '+f(Qy)+'A'+f(95)+' 95 0 0 1 '+f(right)+' '+fy+'Z" fill="#dce7ee" stroke="#344454" stroke-width="2"/><path d="M'+f(left)+' '+fy+'L'+f(Qx)+' '+f(Qy)+'" stroke="#a64b21" stroke-width="4" stroke-dasharray="3 3"/><path d="M'+ox+' '+fy+'V54M'+ox+' '+fy+'L'+f(tx)+' '+f(ty)+'" stroke="#64748b" stroke-dasharray="4 3"/><circle cx="'+f(tx)+'" cy="'+f(ty)+'" r="3" fill="#263746"/><circle data-cart-ball cx="'+f(X(z.x))+'" cy="'+f(Y(z.y))+'" r="4.5" fill="#195f99"/>'+arrow+'<g fill="#263746" font-size="13"><text x="120" y="27">'+(sign===0?'台車：等速':'台車の加速度')+'</text><text x="'+f(Qx-15)+'" y="'+f(Qy-9)+'">Q</text><text x="'+f(ox-3)+'" y="45">R</text><text x="'+f(tx+9)+'" y="'+f(ty-5)+'">T</text><text x="'+f(ox-4)+'" y="167">O</text></g></svg>';
}
export function cartAnimation(a){
 const p=cartParams(a.params);
 return '<section class="animation" aria-label="加速度を切り替える台車" data-animation-kind="accelerating-cart-hill" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>加速度を切り替える台車</h4><p>'+esc(a.learningGoal)+'</p><div data-cart-device>'+cartDevice(p,0)+'</div><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><button type="button" data-cart-q>Q</button><button type="button" data-cart-r>R</button><label class="slider-label">経過時間<input type="range" data-time min="0" max="1" step="any" value="0"></label></div><p data-state aria-live="off">'+esc(cartOutput(p,0))+'</p><p>'+esc(a.caption)+'</p></section>';
}
