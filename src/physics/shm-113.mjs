export function params(p){
  for(const k of ['M','m','u','w','g','L','k','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
  const tau=2*p.w/p.g,d=p.u*tau,a=p.m*p.u/p.M,b=p.m*p.u/(2*p.M+p.m),sc=d+a*tau,r=a+b,V=(-a+2*b)/3,Xc=(2*d-a*tau)/3,omega=Math.sqrt(3*p.k/(2*p.M));
  if(!(p.L>sc))throw new RangeError('cord must be slack at catch');
  const ts=(p.L-sc)/r,half=Math.PI/omega,tc=tau+ts+half+p.L/r;
  return {...p,tau,d,a,b,sc,r,V,Xc,omega,ts,half,tc,D:p.L+r/omega};
}
export function state(p,f){
  const z=params(p);if(!Number.isFinite(f)||f<0||f>1)throw new RangeError('fraction');
  const {tau,d,a,b,sc,r,V,Xc,omega,ts,half,tc,L,u,w,g}=z,t=f*tc;
  if(t<tau)return {t,phase:'投球・飛行',xA:-a*t,xB:d,s:d+a*t,X:(2*d-a*t)/3,vs:a,F:0,vA:-a,vB:0,ball:{x:u*t,y:Math.max(0,w*t-g*t*t/2)}};
  const h=t-tau,X=Xc+V*h;let s,vs,phase;
  if(h<ts){s=sc+r*h;vs=r;phase='捕球後・たるみ';}
  else if(h<ts+half){const phi=omega*(h-ts);s=L+r/omega*Math.sin(phi);vs=r*Math.cos(phi);phase='張力あり';}
  else{s=Math.max(0,L-r*(h-ts-half));vs=-r;phase=f===1?'台車衝突':'再びたるみ';}
  if(f===1)s=0;
  return {t,phase,s,vs,X,xA:X-2*s/3,xB:X+s/3,vA:V-2*vs/3,vB:V+vs/3,F:z.k*Math.max(0,s-L),ball:null};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const txt=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" style="font-size:12px;stroke-width:1px">'+s+'</text>';
const math=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" style="font-family:Times New Roman,Liberation Serif,Times,serif;font-size:14px;stroke-width:1px;font-style:italic">'+s+'</text>';
export function output(s){return s.phase+' ／ t = '+s.t.toFixed(2)+' s ／ 間隔 = '+s.s.toFixed(2)+' m ／ 張力 = '+s.F.toFixed(2)+' N ／ 重心 = '+s.X.toFixed(2)+' m';}
export function motion(p,s){
  const z=params(p),extent=z.D+z.d+Math.abs(z.V)*z.tc,scale=310/extent,origin=55+scale*(z.a*z.tau+2*z.D/3),px=x=>origin+scale*x;
  // Draw point-cart positions with fixed opposite offsets, so the finite drawing meets at the point collision.
  const A=px(s.xA)-18,B=px(s.xB)+18,ax=A+18,bx=B-18;
  const cart=(x,name,color)=>'<g stroke="#526575" stroke-width="1.6" fill="none"><rect x="'+(x-18)+'" y="97" width="36" height="12" fill="'+color+'"/><circle cx="'+(x-11)+'" cy="114" r="5"/><circle cx="'+(x+11)+'" cy="114" r="5"/><circle cx="'+x+'" cy="64" r="7"/><path d="M'+x+' 71V85m-9-9 9 4 9-6M'+x+' 85l-8 12m8-12 8 12"/></g>'+txt(x,137,name);
  let cord='M'+ax+' 103';
  const span=bx-ax;
  if(span>0.01){if(s.s<=z.L){for(let i=1;i<=6;i++)cord+=' Q'+(ax+span*(i-.5)/6)+' '+(103+Math.min(14,span/9)*(i%2?1:-1))+' '+(ax+span*i/6)+' 103';}
  else{for(let i=1;i<=12;i++)cord+=' L'+(ax+span*i/13)+' '+(103+(i%2?-3:3));cord+=' L'+bx+' 103';}}
  const ball=s.ball?'<circle cx="'+(px(s.ball.x)-18+36*Math.min(1,s.t/z.tau))+'" cy="'+(76-40*s.ball.y/(z.w*z.w/(2*z.g)))+'" r="4.5" fill="#195f99"/>':'';
  return '<svg viewBox="0 0 420 155" role="img" aria-label="二台車とゴムひも。青い球は捕球まで表示。茶色の線はひも"><path d="M8 119H412" stroke="#526575" stroke-width="2"/><path d="'+cord+'" fill="none" stroke="#9a622c" stroke-width="2"/>'+cart(A,'A','#d5e5f1')+cart(B,'B','#e9ded1')+ball+'<path d="M'+px(s.X)+' 124v7" stroke="#9a622c" stroke-width="2"/>'+math(px(s.X),150,'X')+'</svg>';
}
export function graph(p,s){
  const z=params(p),px=t=>50+345*t/z.tc,py=d=>165-135*d/(z.D*1.1),path=Array.from({length:241},(_,i)=>{const t=i/240;return (i?'L':'M')+px(t*z.tc).toFixed(2)+' '+py(state(p,t).s).toFixed(2)}).join(' ');
  const guides=[z.tau,z.tau+z.ts,z.tau+z.ts+z.half].map(t=>'<path d="M'+px(t)+' 165V22" stroke="#aab4be" stroke-dasharray="3 4"/>').join('');
  return '<svg viewBox="0 0 420 205" role="img" aria-label="台車間隔と時刻のグラフ。自然長を超える半周期だけ張力が働く"><path d="M50 18V165H401l-7-4m7 4-7 4" stroke="#526575" fill="none"/>'+guides+'<path d="M50 '+py(z.L)+'H395" stroke="#9a622c" stroke-dasharray="4 4"/><path d="'+path+'" stroke="#195f99" stroke-width="2.5" fill="none"/><circle cx="'+px(s.t)+'" cy="'+py(s.s)+'" r="4" fill="#a4521c"/>'+math(17,py(z.L)+4,'L')+math(17,py(z.D)+4,'D')+math(19,20,'s')+math(407,182,'t')+txt(42,181,'0')+txt(370,192,z.tc.toFixed(2)+' s')+'</svg>';
}
export function animation(a){
  const p=a.params,s=state(p,0);
  return '<section class="animation animation-focus" data-animation-kind="shm-113" data-animation="'+esc(JSON.stringify(p))+'"><h4>投球から台車の衝突まで</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+motion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>リセット</button><label class="slider-label">時刻 <input type="range" data-time min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(output(s))+'</output><figure class="animation-graph"><div data-graph>'+graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
