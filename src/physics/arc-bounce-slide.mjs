export function arcBounceParams(p){
 const {m,M,h,alpha,g,v0,e,L}=p;
 if(![m,M,h,g,v0,L].every(x=>Number.isFinite(x)&&x>0)||!(alpha>0&&alpha<Math.PI/2)||!(e>0&&e<1))throw new RangeError('arc bounce params');
 const c=Math.cos(alpha),s=Math.sin(alpha),eta=M/(M+m),u2=v0*v0-2*g*h,w2=(eta*v0*v0-2*g*h)/(eta*c*c+s*s);
 if(!(u2>0&&w2>0))throw new RangeError('departure speed');
 const mode=(u,V)=>{const a=u*c,b=u*s,T=2*b/g,limit=T/(1-e),xLimit=a*limit,tEnd=L/a;return {u,V,a,b,T,limit,xLimit,tEnd};};
 const fixed=mode(Math.sqrt(u2),0),w=Math.sqrt(w2),free=mode(w,m*(v0-w*c)/(M+m));
 if(!(L>fixed.xLimit&&L>free.xLimit))throw new RangeError('deck must contain accumulation point');
 return {...p,R:h/(1-c),fixed,free,end:Math.max(fixed.tEnd,free.tEnd)};
}
export function arcBounceState(p,q,time){
 if(!Number.isFinite(time)||time<0)throw new RangeError('time');
 const t=Math.min(time,q.tEnd),x=Math.min(p.L,q.a*t),finished=time>=q.tEnd-1e-12;
 if(t>=q.limit-1e-12)return {t,x,y:0,vy:0,n:null,sliding:true,finished,shift:q.V*t};
 const remaining=(q.limit-t)/q.limit;
 let n=Math.max(0,Math.floor(Math.log(remaining)/Math.log(p.e)));
 const start=k=>q.limit*(1-p.e**k);
 while(n>0&&t<start(n)-1e-12)n--;
 while(t>=start(n+1)&&start(n+1)>start(n))n++;
 const dt=Math.max(0,t-start(n)),b=q.b*p.e**n;
 return {t,x,y:Math.max(0,b*dt-p.g*dt*dt/2),vy:b-p.g*dt,n,sliding:false,finished,shift:q.V*t};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const fmt=x=>x.toFixed(2);
export function arcBounceOutput(p,t){
 const row=(name,q)=>{const s=arcBounceState(p,q,t);return name+'：'+(s.finished?'D到達':s.sliding?'滑走':'飛行'+(s.n+1))+' / x '+fmt(s.x)+' m / 高さ '+fmt(s.y)+' m / 台の変位 '+fmt(s.shift)+' m';};
 return 't = '+fmt(t)+' s / '+row('固定',p.fixed)+' / '+row('自由',p.free);
}
export function arcBounceGraphic(p,t){
 const scale=Math.min(40,238/p.L,40/Math.max(p.fixed.b*p.fixed.b/(2*p.g),p.free.b*p.free.b/(2*p.g))),C=100,D=C+p.L*scale,B=C-p.R*Math.sin(p.alpha)*scale,r=p.R*scale;
 const row=(q,y,label,color,fixed)=>{
  const s=arcBounceState(p,q,t),bottom=y+p.h*scale+8,by=y+p.h*scale,xL=C+q.xLimit*scale;
  let path='';
  for(let n=0;n<9;n++){const v=q.b*p.e**n,T=q.T*p.e**n,x0=C+q.a*q.limit*(1-p.e**n)*scale,x1=x0+q.a*T*scale;path+=(n?'L':'M')+fmt(x0)+' '+y+' Q'+fmt((x0+x1)/2)+' '+fmt(y-v*v/p.g*scale)+' '+fmt(x1)+' '+y;}
  path+=' L'+fmt(xL)+' '+y+' L'+fmt(D)+' '+y;
  return '<g><text x="10" y="'+(y-38)+'" font-size="13">'+label+'</text><path d="M'+fmt(B-14)+' '+fmt(by)+'H'+fmt(B)+' A'+fmt(r)+' '+fmt(r)+' 0 0 0 '+C+' '+y+' H'+fmt(D)+' V'+fmt(bottom)+' H'+fmt(B-14)+'Z" fill="#e5edf3" stroke="#334155"/><path d="M8 '+fmt(bottom)+'H350" stroke="#334155"/>'+(fixed?'<path d="M'+fmt(B)+' '+fmt(bottom-4)+'v9h12v-9 M'+fmt(D-24)+' '+fmt(bottom-4)+'v9h12v-9" stroke="#334155" stroke-width="2" fill="none"/>':'')+'<path d="'+path+'" stroke="'+color+'" stroke-width="1.6" fill="none" stroke-dasharray="4 2"/><path d="M'+fmt(xL)+' '+(y-10)+'V'+(y+8)+'" stroke="#b45309"/><circle data-arc-ball="'+(fixed?'fixed':'free')+'" cx="'+fmt(C+s.x*scale)+'" cy="'+fmt(y-s.y*scale-4)+'" r="4" fill="'+color+'" stroke="#334155"/><text x="'+C+'" y="'+(y+13)+'" font-size="11">C</text><text x="'+fmt(D)+'" y="'+(y+13)+'" font-size="11" text-anchor="end">D</text><text x="'+fmt(xL)+'" y="'+(y-14)+'" text-anchor="end" font-size="11">集積</text></g>';
 };
 return '<svg viewBox="0 0 360 220" role="img" aria-label="固定台と自由台の円弧発射台、水平面での跳躍と滑走を台座標で比較">'+row(p.fixed,75,'固定台','#24678b',true)+row(p.free,174,'自由台','#a64b21',false)+'</svg>';
}
export function arcBounceAnimation(a){
 const p=arcBounceParams(a.params);
 return '<section class="animation" data-animation-kind="arc-bounce-slide" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="跳躍と滑走の比較"><h4>固定台と自由台</h4><figure><div data-arc-graphic>'+arcBounceGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>初期状態</button><label class="slider-label">経過時刻 (s) <input data-time type="range" min="0" max="'+p.end+'" step="any" value="0"></label><button type="button" data-free-limit>自由台の集積</button><button type="button" data-fixed-limit>固定台の集積</button><button type="button" data-arc-end>D到達</button></div><output data-state aria-live="off">'+esc(arcBounceOutput(p,0))+'</output><p>'+esc(a.learningGoal)+'</p></section>';
}
