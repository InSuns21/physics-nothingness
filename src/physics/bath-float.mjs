// Analytic first ascent in a finite tank; x is upward from floating equilibrium.
export function bathParams(p){
 if(!['S','L','m','A','rho','g','h'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.A<=p.S||p.m>=p.rho*p.S*p.L)throw new RangeError('bath parameters');
 const d=p.m/(p.rho*p.S),alpha=p.A/(p.A-p.S),b=(p.L-d)/alpha,c=d/alpha,k=p.rho*p.g*p.S*alpha,w=Math.sqrt(k/p.m),a=k*b/p.m;
 const t1=Math.sqrt(2*p.h/a),v1=a*t1,R=Math.hypot(b,v1/w),phi=Math.atan2(v1/w,-b);
 // x=R*cos(phi-w*t), v=R*w*sin(phi-w*t).
 const launch=R>c,theta=launch?Math.acos(c/R):0,t2=(phi-theta)/w,v2=launch?R*w*Math.sin(theta):0,t3=v2/p.g;
 return {...p,d,alpha,b,c,k,w,a,t1,v1,R,phi,launch,t2,v2,t3,T:t1+t2+t3};
}
export function bathState(p,t){
 t=Math.max(0,Math.min(p.T,t));let x,v;
 if(t<=p.t1){x=-p.b-p.h+p.a*t*t/2;v=p.a*t;}
 else if(t<=p.t1+p.t2){const angle=p.phi-p.w*(t-p.t1);x=p.R*Math.cos(angle);v=p.R*p.w*Math.sin(angle);}
 else{const u=t-p.t1-p.t2;x=p.c+p.v2*u-p.g*u*u/2;v=p.v2-p.g*u;}
 const y=Math.max(-p.b,Math.min(p.c,x))*p.S/(p.A-p.S),depth=Math.max(0,Math.min(p.L,p.d-p.alpha*x)),F=p.rho*p.g*p.S*depth-p.m*p.g;
 return {t,x,v,y,depth,F};
}
export function bathOutput(s){return 't = '+s.t.toFixed(3)+' s / x = '+s.x.toFixed(3)+' m / 液面下降量 = '+s.y.toFixed(3)+' m / v = '+s.v.toFixed(3)+' m/s';}
export function bathGraphic(p,s){
 const scale=320,base=122,water=base+s.y*scale,bot=base+(p.d-s.x)*scale,top=bot-p.L*scale,half=31,tankHalf=half*Math.sqrt(p.A/p.S),cx=150,floor=base+(p.d+p.b+p.h)*scale+16;
 return '<svg viewBox="0 0 340 '+(floor+18)+'" role="img" aria-label="円柱と水面の位置。水面は円柱の部分水没時に移動する。"><path d="M'+(cx-tankHalf)+' 14V'+floor+'H'+(cx+tankHalf)+'V14" fill="none" stroke="#344454" stroke-width="2"/><rect x="'+(cx-tankHalf+1)+'" y="'+water+'" width="'+(2*tankHalf-2)+'" height="'+(floor-water-1)+'" fill="#dceef8"/><path data-water d="M'+(cx-tankHalf)+' '+water+'H'+(cx+tankHalf)+'" stroke="#397eaa" stroke-width="2"/><path d="M'+(cx-tankHalf-12)+' '+base+'H'+(cx+tankHalf+12)+'" stroke="#65798a" stroke-dasharray="4 3"/><rect data-body x="'+(cx-half)+'" y="'+top+'" width="'+(2*half)+'" height="'+(p.L*scale)+'" fill="#f5e4ce" stroke="#344454" stroke-width="2"/><g font-size="14" fill="#263746"><text x="15" y="'+(base-6)+'">静止時水面</text><text x="'+(cx+tankHalf+8)+'" y="'+(water+5)+'">現在の水面</text><text x="'+cx+'" y="'+(top+32)+'" text-anchor="middle">円柱</text></g></svg>';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function bathAnimation(a){
 const p=bathParams(a.params),s=bathState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="bath-float" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="円柱の浮上"><h4>円柱の浮上</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-bath-motion>'+bathGraphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(bathOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
