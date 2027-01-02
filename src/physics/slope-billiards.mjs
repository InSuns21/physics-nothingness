// Post-impact trajectories on a north-south invariant surface.
export function billiardParams({h,g,k,pRatio,d},n=2048){
 if(![h,g,k,pRatio,d].every(Number.isFinite)||h<=0||g<=0||k<=0||k>=h||d<=0||pRatio<=5/3||!Number.isInteger(n)||n<16)throw RangeError('billiard parameters');
 const b=Math.sqrt(2*g*k),p=pRatio*b,q=Math.sqrt((p+b)*(3*p-5*b)/5),P=Math.sqrt(p*p-2*g*h),a=(3*b+p)/2,c=5*q/2;
 if(!(P>0&&a*a>2*g*h))throw RangeError('return or launch impossible');
 const W=4*h,wall=4*d,hit=wall-d,delay=2*d/p,flat=hit/p;
 // x=-W*s, z=h*(3s²-2s³). Arc-length correction in projected speed.
 const dt=s=>W*Math.hypot(1,6*h*s*(1-s)/W)/Math.sqrt(p*p-2*g*h*s*s*(3-2*s));
 const table=[0];for(let i=1;i<=n;i++)table.push(table[i-1]+(dt((i-1)/n)+dt(i/n))/(2*n));
 const slope=table[n],arrival=flat+slope+delay,T=arrival+.4*h/P;
 return {h,g,k,pRatio,d,b,p,q,P,a,c,W,wall,hit,delay,flat,table,n,slope,arrival,T,gap:P*delay};
}
export function billiardWest(p,t){
 if(t<=p.flat)return p.hit-p.p*t;
 const u=t-p.flat;if(u>=p.slope)return -p.W-p.P*(u-p.slope);
 let lo=0,hi=p.n;while(hi-lo>1){const mid=(lo+hi)>>1;if(p.table[mid]<=u)lo=mid;else hi=mid;}
 return -p.W*(lo+(u-p.table[lo])/(p.table[hi]-p.table[lo]))/p.n;
}
export function billiardState(p,t){
 if(!Number.isFinite(t)||t<0||t>p.T+1e-9)throw RangeError('time');
 t=Math.min(t,p.T);const turn=p.d/p.p;
 return {t,xC:billiardWest(p,t),xB:t<=turn?p.hit+p.p*t:t<=p.delay?p.wall-p.p*(t-turn):billiardWest(p,t-p.delay),y:p.q*t};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function billiardGraphic(p,t){
 const state=billiardState(p,t),min=billiardWest(p,p.T)-.18*p.h,max=p.wall,scale=Math.min(345/(max-min),176/(p.q*p.T)),X=x=>25+(x-min)*scale,Y=y=>220-y*scale,f=n=>n.toFixed(2),pt=(x,y)=>f(X(x))+' '+f(Y(y));
 const paths=key=>Array.from({length:81},(_,i)=>{const s=billiardState(p,t*i/80);return(i?'L':'M')+pt(s[key],s.y)}).join(' ');
 return '<svg viewBox="0 0 410 250" role="img" aria-label="衝突後のBとCの平面軌跡。Bは東の壁で反射し、Cは先に坂を上る。"><rect x="'+f(X(min))+'" y="25" width="'+f(X(-p.W)-X(min))+'" height="201" fill="#edf3f7"/><rect x="'+f(X(-p.W))+'" y="25" width="'+f(p.W*scale)+'" height="201" fill="#d7e5ec"/><rect x="'+f(X(0))+'" y="25" width="'+f(p.wall*scale)+'" height="201" fill="#f7f3e9"/><path d="M'+f(X(p.wall))+' 25V226" stroke="#334155" stroke-width="2"/><path d="'+paths('xB')+'" stroke="#b45309" stroke-width="2" fill="none"/><path d="'+paths('xC')+'" stroke="#258064" stroke-width="2" stroke-dasharray="5 3" fill="none"/><circle data-billiard-b cx="'+f(X(state.xB))+'" cy="'+f(Y(state.y))+'" r="6" fill="#b45309"/><circle data-billiard-c cx="'+f(X(state.xC))+'" cy="'+f(Y(state.y))+'" r="4" fill="#258064" stroke="white"/><g font-size="12" fill="#1e293b"><text x="'+f(X((min-p.W)/2))+'" y="18" text-anchor="middle">上段</text><text x="'+f(X(-p.W/2))+'" y="18" text-anchor="middle">坂</text><text x="'+f(X(p.wall/2))+'" y="18" text-anchor="middle">下段</text><text x="'+f(X(p.wall)+6)+'" y="40">壁</text><text x="24" y="243" fill="#b45309">● B</text><text x="78" y="243" fill="#258064">● C</text><text x="260" y="243">東 →　北 ↑</text></g></svg>';
}
export function billiardOutput(p,t){const s=billiardState(p,t);return (t>=p.arrival?'両球が上段':t<p.d/p.p?'Bが壁へ':t<p.delay?'Bが反射':'帰還中')+' / 時刻 '+s.t.toFixed(2)+' s / 東西間隔 '+(s.xB-s.xC).toFixed(3)+' m';}
export function billiardAnimation(a){const p=billiardParams(a.params);return '<section class="animation" data-animation-kind="slope-billiards" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="坂のおはじき"><h4>壁反射後の二球</h4><figure><div data-billiard-graphic>'+billiardGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label class="slider-label">時刻 (s) <input type="range" data-billiard-time min="0" max="'+p.T+'" step="any" value="0"></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-billiard-turn>壁反射</button><button type="button" data-billiard-end>帰還後</button><button type="button" data-reset>先頭</button></div><output data-state aria-live="off">'+esc(billiardOutput(p,0))+'</output><p>'+esc(a.learningGoal)+'</p></section>';}
