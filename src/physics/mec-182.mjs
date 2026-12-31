// MEC-182: translational cart, dissipative straight segment, conservative arc and free flight.
export function params(a,n=1024){
 const {m,M,r,l,mu,g,u0,duration}=a;
 if(![m,M,r,l,mu,g,u0,duration].every(Number.isFinite)||Math.min(m,M,r,l,g,u0,duration)<=0||mu<0||n<16)throw new RangeError('mec-182 params');
 const b=m/(M+m),U=b*u0,A=mu*g/(1-b),wB2=u0*u0-2*A*l,wD2=wB2-4*g*r/(1-b);
 if(wD2<g*r-1e-9)throw new RangeError('mec-182 contact');
 const wB=Math.sqrt(wB2),wD=Math.sqrt(wD2),tB=2*l/(u0+wB),tf=2*Math.sqrt(r/g),d=wD*tf;
 const w=th=>Math.sqrt(((1-b)*wD2+2*g*r*(1+Math.cos(th)))/(1-b*Math.cos(th)**2));
 const h=Math.PI/n,times=[0],f=th=>r/w(th);
 for(let i=0;i<n;i++){const x=i*h,y=x+h;times.push(times[i]+h*(f(x)+4*f((x+y)/2)+f(y))/6);}
 const tD=tB+times[n],end=tD+tf;
 return {...a,b,U,A,wB,wD,tB,tD,tf,d,w,n,h,times,end};
}
export function state(p,t){
 t=Math.max(0,Math.min(p.end,t));const {r,l,b,U,A,u0,tB,tD,wD,g}=p;let x,y,vx,vy,N,phase;
 if(t<tB){x=u0*t-A*t*t/2;y=0;vx=u0-A*t;vy=0;N=p.m*g;phase='水平面';}
 else if(t<tD){let a=0,z=p.n;const s=t-tB;while(z-a>1){let j=(z+a)>>1;if(p.times[j]<=s)a=j;else z=j;}
 const th=p.h*(a+(s-p.times[a])/(p.times[z]-p.times[a])),w=p.w(th);x=l+r*Math.sin(th);y=r*(1-Math.cos(th));vx=w*Math.cos(th);vy=w*Math.sin(th);N=p.m*(w*w/r+g*Math.cos(th))/(1+p.m/p.M*Math.sin(th)**2);phase='円弧';
 }else{const s=t-tD;x=l-wD*s;y=Math.max(0,2*r-g*s*s/2);vx=-wD;vy=-g*s;N=0;phase='放物運動';}
 const X=U*t-b*x,V=U-b*vx;
 return {t,x,y,X,V,vx,vy,N,phase};
}
const f=x=>x.toFixed(3),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function output(p,q){const z=state(p,p.end*q);return 't = '+f(z.t)+' s / '+z.phase+' / 台の地上位置 '+f(z.X)+' m / 相対水平速度 '+f(z.vx)+' m/s / 高さ '+f(z.y)+' m / N/(mg) = '+f(z.N/(p.m*p.g));}
export function device(p,q){
 const z=state(p,p.end*q),margin=20,minX=-p.b*p.l-Math.max(0,p.d-p.l),maxX=p.U*p.end+p.l+p.r,scale=Math.min(340/(maxX-minX),110/(2*p.r)),px=x=>margin+(x-minX)*scale,y=135,R=p.r*scale,ax=px(z.X),bx=px(z.X+p.l),cx=px(z.X+z.x);
 return '<svg viewBox="0 0 380 179" role="img" aria-label="地上座標で動く台、半円レール、小物体"><path d="M8 153H372" stroke="#334155" stroke-width="1.5"/><rect x="'+ax+'" y="'+y+'" width="'+p.l*scale+'" height="18" fill="#e5edf3" stroke="#334155"/><path d="M'+ax+' '+y+'H'+bx+'" stroke="#9a5427" stroke-dasharray="4 3"/><path d="M'+bx+' '+y+' A'+R+' '+R+' 0 0 0 '+bx+' '+(y-2*R)+'" fill="none" stroke="#334155" stroke-width="2"/><circle data-ball cx="'+cx+'" cy="'+(y-z.y*scale)+'" r="3.7" fill="#195f99"/><g font-size="12" fill="#1e293b"><text x="'+(ax+3)+'" y="148">A</text><text x="'+(bx-12)+'" y="148">B</text><text x="'+(bx-5)+'" y="'+(y-2*R-8)+'">D</text><text x="12" y="170">床（地上座標）</text></g></svg>';
}
export function animation(a){const p=params(a.params);return '<section class="animation" aria-label="可動台の半円レール" data-animation-kind="mec-182" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>半円レールから台へ戻る運動</h4><p>'+esc(a.learningGoal)+'</p><div data-device>'+device(p,0)+'</div><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><button type="button" data-top>頂点</button><label class="slider-label">経過時間<input type="range" data-time min="0" max="1" step="any" value="0"></label></div><p data-state aria-live="off">'+esc(output(p,0))+'</p><p>'+esc(a.caption)+'</p></section>';}
