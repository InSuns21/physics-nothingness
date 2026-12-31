export function coilParams(p){
 for(const k of ['m','g','k','R','L','tMax'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 const gamma=p.R/(2*p.L),omega2=p.k*p.k/(p.m*p.L)-gamma*gamma;
 if(omega2<=0)throw new RangeError('animation requires underdamped parameters');
 return {...p,gamma,omega:Math.sqrt(omega2),vInf:p.m*p.g*p.R/(p.k*p.k),iInf:p.m*p.g/p.k};
}
export function coilState(p,t,withL=true){
 if(!Number.isFinite(t)||t<0||t>p.tMax+1e-12)throw new RangeError('time');
 let v,a,I,x;
 if(withL){
  const C=-p.vInf,D=(p.g-p.gamma*p.vInf)/p.omega,z=p.omega*t,e=Math.exp(-p.gamma*t);
  v=p.vInf+e*(C*Math.cos(z)+D*Math.sin(z));
  a=e*((-p.gamma*C+p.omega*D)*Math.cos(z)+(-p.gamma*D-p.omega*C)*Math.sin(z));
  I=(p.m*p.g-p.m*a)/p.k;
  x=(p.L*I+p.R*p.m*(p.g*t-v)/p.k)/p.k;
 }else{
  const tau=p.m*p.R/(p.k*p.k);
  v=-p.vInf*Math.expm1(-t/tau);a=p.g*Math.exp(-t/tau);I=p.k*v/p.R;
  x=p.vInf*(t+tau*Math.expm1(-t/tau));
 }
 const U=withL?p.L*I*I/2:0,Q=p.m*p.g*x-p.m*v*v/2-U;
 return {t,v,a,I,x,U,Q,dI:withL?(p.k*v-p.R*I)/p.L:p.k*a/p.R};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const f=x=>(Math.abs(x)<1e-12?0:x).toFixed(3);
export function coilOutput(s){return '時間 '+f(s.t)+' s ／ 速度 '+f(s.v)+' m/s ／ 電流 '+f(s.I)+' A ／ 落下距離 '+f(s.x*1000)+' mm ／ 磁気エネルギー '+f(s.U*1000)+' mJ';}
export function coilMotion(p,s){
 const z=coilState(p,s.t,false),end=Math.max(coilState(p,p.tMax).x,coilState(p,p.tMax,false).x),Y=x=>48+88*x/end;
 const loop=(cx,u,color)=>'<rect x="'+(cx-51)+'" y="'+Y(u.x)+'" width="102" height="51" fill="none" stroke="'+color+'" stroke-width="3"/>';
 return '<svg viewBox="0 0 420 221" role="img" aria-label="自己誘導ありとなしの鉛直長方形コイルの落下距離比較"><rect x="24" y="31" width="372" height="163" fill="#edf5fa" rx="4"/><path d="M24 48H396M210 31V194" stroke="#9aaab5" stroke-dasharray="4 4"/>'+loop(116,s,'#195f99')+loop(304,z,'#a54f22')+'<g font-size="13" fill="#263746" text-anchor="middle"><text x="116" y="19">自己誘導あり</text><text x="304" y="19">自己誘導なし</text><text x="116" y="213">'+f(s.x*1000)+' mm</text><text x="304" y="213">'+f(z.x*1000)+' mm</text></g></svg>';
}
export function coilGraph(p,s){
 const X=t=>46+334*t/p.tMax,Y=y=>173-140*y/1.5;
 const path=(key,scale,withL)=>Array.from({length:161},(_,i)=>{const t=p.tMax*i/160;return (i?'L':'M')+X(t).toFixed(2)+' '+Y(coilState(p,t,withL)[key]/scale).toFixed(2)}).join('');
 const curve=(key,scale,color,withL)=>'<path d="'+path(key,scale,withL)+'" fill="none" stroke="'+color+'" stroke-width="2.4"'+(withL?'':' stroke-dasharray="5 4"')+'/>';
 return '<svg viewBox="0 0 420 224" role="img" aria-label="終端値で規格化した落下速度と電流。自己誘導なしでは同じ単調増加曲線、ありでは速度が電流より先に終端値を超える。"><g stroke="#687982" fill="none"><path d="M46 25V173H380"/><path d="M46 '+Y(1)+'H380" stroke-dasharray="3 4"/><path d="M'+X(s.t)+' 25V173" stroke-dasharray="3 4"/></g>'+curve('v',p.vInf,'#737b80',false)+curve('v',p.vInf,'#195f99',true)+curve('I',p.iInf,'#a54f22',true)+'<circle cx="'+X(s.t)+'" cy="'+Y(s.v/p.vInf)+'" r="4" fill="#195f99"/><circle cx="'+X(s.t)+'" cy="'+Y(s.I/p.iInf)+'" r="4" fill="#a54f22"/><g fill="#263746" font-size="13"><text x="38" y="177" text-anchor="end">0</text><text x="38" y="'+(Y(1)+4)+'" text-anchor="end">1</text><text x="380" y="190" text-anchor="end">'+p.tMax+' s</text><text x="46" y="17">終端値との比</text><text x="46" y="212" fill="#195f99">青：速度</text><text x="145" y="212" fill="#a54f22">橙：電流</text><text x="250" y="212">破線：自己誘導なし</text></g></svg>';
}
export function coilAnimation(a){
 const p=coilParams(a.params),s=coilState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="em-155" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>落下速度と電流の遅れ</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+coilMotion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時間 [s] <input type="range" data-time min="0" max="'+p.tMax+'" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(coilOutput(s))+'</output><figure class="animation-graph"><div data-graph>'+coilGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
