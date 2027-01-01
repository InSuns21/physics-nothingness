const rad=d=>d*Math.PI/180;
const f=n=>n.toFixed(2);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function launchParams(p){
 if(!p||!['m','k','g','x','L'].every(key=>Number.isFinite(p[key])&&p[key]>0)||p.L<=p.x||p.k*p.x<=2*p.m*p.g)throw Error('spring launch: parameters must permit launch at all slider angles');
 return p;
}
export function launchState(p,deg,fraction){
 launchParams(p);
 if(!Number.isFinite(deg)||deg<=0||deg>=90||!Number.isFinite(fraction)||fraction<0||fraction>1)throw Error('spring launch: invalid angle/time');
 const a=rad(deg),sn=Math.sin(a),cs=Math.cos(a),w=Math.sqrt(p.k/p.m),c0=p.m*p.g*sn/p.k;
 const tA=Math.acos(-c0/(p.x-c0))/w,v=Math.sqrt(p.k*p.x*p.x/p.m-2*p.g*p.x*sn);
 const tF=2*v*sn/p.g,t=(tA+tF)*fraction,s=v*cs*tF;
 if(t<tA){const c=c0+(p.x-c0)*Math.cos(w*t);return {t,tA,tF,s,v,c,X:-c*cs,Y:-c*sn,speed:(p.x-c0)*w*Math.sin(w*t),phase:'ばね接触中'};}
 const dt=Math.min(tF,t-tA);
 return {t,tA,tF,s,v,c:0,X:v*cs*dt,Y:v*sn*dt-p.g*dt*dt/2,speed:Math.hypot(v*cs,v*sn-p.g*dt),phase:fraction===1?'着地':'飛行中'};
}
export function launchOutput(p,deg,q){const s=launchState(p,deg,q);return '角度='+deg+'° / '+s.phase+' / 時刻='+f(s.t)+' s / Aまで='+f(s.tA)+' s / 飛行時間='+f(s.tF)+' s / 発射速度='+f(s.v)+' m/s / 飛距離='+f(s.s)+' m';}
export function launchDevice(p,deg,q){
 const a=rad(deg),cs=Math.cos(a),sn=Math.sin(a),s=launchState(p,deg,q);
 const vmax2=p.k*p.x*p.x/p.m,maxRange=vmax2/p.g,scale=Math.min(220/maxRange,112/p.L,85/(vmax2/(2*p.g))),X=x=>155+x*scale,Y=y=>117-y*scale;
 const base=-p.L,end=-s.c;
 const spring=Array.from({length:25},(_,i)=>{const t=i/24,z=base+(end-base)*t,off=i===0||i===24?0:(i%2?4:-4);return (X(z*cs)-off*sn)+' '+(Y(z*sn)-off*cs);}).join('L');
 const curve=Array.from({length:41},(_,i)=>{const t=s.tF*i/40;return X(s.v*cs*t)+' '+Y(s.v*sn*t-p.g*t*t/2);}).join('L');
 const bx=X(base*cs),by=Y(base*sn);
 return '<svg viewBox="0 0 420 255" role="img" aria-label="ばね付き斜面上と空中を移動する小球"><path d="M'+bx+' '+by+'L155 117H403V'+by+'Z" fill="#e5edf3"/><path d="M'+bx+' '+by+'L155 117H403" stroke="#344454" stroke-width="2.5" fill="none"/><path d="M'+spring+'" stroke="#a64b21" stroke-width="2" fill="none"/><path d="M'+curve+'" stroke="#195f99" stroke-width="1.5" stroke-dasharray="4 4" fill="none"/><circle cx="155" cy="117" r="3" fill="#344454"/><circle data-launch-ball cx="'+X(s.X)+'" cy="'+Y(s.Y)+'" r="5" fill="#195f99"/><circle cx="'+X(s.s)+'" cy="117" r="4" fill="white" stroke="#195f99"/><g font-size="12" fill="#263746"><text x="147" y="107">A</text><text x="'+Math.max(8,bx-24)+'" y="'+(by+17)+'">固定端</text><text x="310" y="139">水平面</text><text x="12" y="17">青：小球　破線：飛行経路</text></g></svg>';
}
export function launchGraph(p,deg){
 const s=launchState(p,deg,0),maxRange=p.k*p.x*p.x/(p.m*p.g),X=d=>50+d*3.7,Y=r=>145-r*100/maxRange;
 const curve=Array.from({length:91},(_,d)=>{const a=rad(d),r=(maxRange-2*p.x*Math.sin(a))*Math.sin(2*a);return X(d)+' '+Y(r);}).join('L');
 return '<svg viewBox="0 0 420 185" role="img" aria-label="発射角度と水平飛距離の関係"><path d="M50 20V145H395" fill="none" stroke="#344454"/><path d="M'+curve+'" fill="none" stroke="#195f99" stroke-width="2.5"/><circle cx="'+X(deg)+'" cy="'+Y(s.s)+'" r="5" fill="white" stroke="#195f99" stroke-width="2"/><g font-size="12" fill="#263746"><text x="8" y="18">s (m)</text><text x="44" y="149" text-anchor="end">0</text><text x="44" y="49" text-anchor="end">'+f(maxRange)+'</text><text x="50" y="165">0°</text><text x="161" y="165" text-anchor="middle">30°</text><text x="272" y="165" text-anchor="middle">60°</text><text x="383" y="165" text-anchor="middle">90°</text><text x="399" y="145">θ</text></g></svg>';
}
export function launchAnimation(a){
 const p=launchParams(a.params),deg=30;
 return '<section class="animation" aria-label="ばね付き斜面からの発射" data-animation-kind="spring-ramp-launch" data-animation="'+esc(JSON.stringify(p))+'"><h4>角度と運動の二つの区間</h4><p>'+esc(a.learningGoal)+'</p><div data-launch-device>'+launchDevice(p,deg,0)+'</div><div class="controls"><label>角度 (°) <input data-launch-angle type="range" min="5" max="85" step="1" value="30"></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">着地までの割合 <input data-time type="range" min="0" max="1" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(launchOutput(p,deg,0))+'</output><div data-launch-graph>'+launchGraph(p,deg)+'</div><p class="caption">'+esc(a.caption)+'</p></section>';
}
