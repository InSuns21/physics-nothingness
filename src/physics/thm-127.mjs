// Quasi-static states along a heating and valve-opening experiment, not elapsed time.
export function params(raw){
 const keys=['P','S','d','b','c','L','alpha','T0','voltage','resistance','sRatio','duration'];
 if(!keys.every(key=>Number.isFinite(raw[key])&&raw[key]>0)||raw.alpha>=1||raw.c<=raw.d||raw.L<=2*raw.d||raw.sRatio<=1)throw new RangeError('THM-127 parameters');
 const {P,S,d,b,c,L,alpha,T0,voltage,resistance,sRatio}=raw;
 const k=P*S/d,D=b+c-d,X=D+L,sMax=d*sRatio,nR=alpha*P*S*b/T0;
 const E0=1.5*alpha*P*S*b+0.5*k*d*d,Eh=k*sMax*(1.5*D+2*sMax),pf=2*Eh/(3*S*X),power=voltage**2/resistance;
 if(sMax>0.75*L||pf<P*(1-1e-12))throw new RangeError('THM-127 right stop cannot be guaranteed');
 return {...raw,k,D,X,sMax,nR,E0,Eh,pf,power,minTime:(1.5*P*S*X-E0+P*S*c)/power,cutoffTime:(Eh-E0+P*S*c)/power};
}
export function state(p,t){
 if(!Number.isFinite(t)||t<0||t>4)throw new RangeError('THM-127 stage');
 const {P,S,d,b,c,L,k,D,X,sMax,pf,nR,E0,power}=p;
 let B,C,s,p1,p2=0,phase;
 if(t<=1){B=b;C=b+L-d;s=d;p1=P*(p.alpha+(1-p.alpha)*t);phase='定積加熱';}
 else if(t<=2){B=b+c*(t-1);C=B+L-d;s=d;p1=P;phase='定圧膨張';}
 else if(t<=3){s=d+(sMax-d)*(t-2);B=D+s;C=X;p1=k*s/S;phase='ばねを圧縮';}
 else {s=sMax*(4-t);B=D+s;C=X;p1=pf+k*s*(3*L-4*s)/(3*S*X);p2=Math.max(0,p1-k*s/S);phase='弁を開放';}
 const v1=S*B,v2=S*(C-B),U=1.5*(p1*v1+p2*v2),spring=0.5*k*s*s,E=U+spring;
 const Q=Math.max(0,E-E0+P*S*(C-(b+L-d)));
 return {t,phase,B,C,s,p1,p2,v1,v2,U,spring,E,Q,time:Q/power,Tmean:2*U/(3*nR),rightReaction:C>=X-1e-12?Math.max(0,S*(p2-P)+k*s):0};
}
const f=(n,digits=2)=>n.toFixed(digits);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export const output=s=>s.phase+' / 左室 '+f(s.p1/1000,2)+' kPa / 中間室 '+f(s.p2/1000,2)+' kPa / ばねの縮み '+f(s.s*100,2)+' cm / 投入 '+f(s.Q,1)+' J / 通電 '+f(s.time,2)+' s / 平均温度 '+f(s.Tmean,1)+' K';
export function graphic(p,s){
 const x=v=>50+300*v/(p.X+1.5*p.d),B=x(s.B),C=x(s.C),nb=x(p.b)-4,nc=x(p.X)+4;
 const left=B+4,right=C-4,lead=8,start=left+lead,end=right-lead,zig=Array.from({length:29},(_,i)=>(i===0?'L':'L')+(start+(end-start)*i/28)+' '+(i===0||i===28?87:i%2===0?77:97)).join(' ');
 const pistonB=s.t>3?'<rect data-piston-b x="'+(B-4)+'" y="44" width="8" height="64" fill="#526779"/><rect x="'+(B-4)+'" y="117" width="8" height="14" fill="#526779"/><path d="M'+(B-13)+' 112H'+(B+13)+'m-5-4 5 4-5 4" stroke="#a64b21" fill="none" stroke-width="2"/>':'<rect data-piston-b x="'+(B-4)+'" y="44" width="8" height="87" fill="#526779"/><rect x="'+(B-7)+'" y="107" width="14" height="10" rx="2" fill="#a64b21"/>';
 return '<svg viewBox="0 0 390 188" role="img" aria-label="二枚のピストン、ばね、ストッパー、ヒーターと弁の位置"><rect x="50" y="44" width="'+(B-54)+'" height="87" fill="#fde6b8"/><rect x="'+(B+4)+'" y="44" width="'+(C-B-8)+'" height="87" fill="'+(s.t>3?'#dbeafe':'#f3f6f8')+'"/><path d="M374 43H50V132H374" fill="none" stroke="#344658" stroke-width="3"/><path d="M'+(nb-9)+' 44H'+nb+'V54ZM'+(nb-9)+' 131H'+nb+'V121ZM'+(nc+9)+' 44H'+nc+'V54ZM'+(nc+9)+' 131H'+nc+'V121Z" fill="#344658"/>'+pistonB+'<rect data-piston-c x="'+(C-4)+'" y="44" width="8" height="87" fill="#526779"/><path d="M'+left+' 87H'+start+zig.replace(/^L/,' L')+' H'+right+'" fill="none" stroke="#344658" stroke-width="2.1"/><path d="M64 65v5l-4 5 8 5-8 5 8 5-8 5 4 5v8" fill="none" stroke="'+(s.t<3?'#a64b21':'#64748b')+'" stroke-width="2.5"/><path d="M64 65H47M40 65H36V82M36 92V108H64M29 82H43M32 92H40'+(s.t<3?'M40 65H47':'M40 65l7-6')+'" fill="none" stroke="#344658"/><g fill="#263746" font-size="12" text-anchor="middle" paint-order="stroke fill" stroke="#fff" stroke-width="2"><text x="'+B+'" y="34">B</text><text x="'+C+'" y="34">C</text><text x="'+((50+B)/2+5)+'" y="61">左室</text><text x="'+((B+C)/2)+'" y="61">'+(s.t>3?'気体':'真空')+'</text><text x="375" y="34" text-anchor="end">外気</text><text x="'+nb+'" y="151">左止め</text><text x="'+nc+'" y="151">右止め</text><text x="18" y="57" text-anchor="start">'+(s.t<3?'通電':'停止')+'</text><text x="195" y="177">'+(s.t>3?'弁：開':'弁：閉')+'　ばね：'+f(s.s*100,2)+' cm 圧縮</text></g></svg>';
}
export function graph(p,s){
 const x=v=>52+280*v/(p.S*(p.D+p.sMax)*1.08),y=pressure=>146-112*pressure/(p.k*p.sMax/p.S*1.1);
 const vs=[0,1,2,3].map(t=>state(p,t)),path=vs.map((a,i)=>(i?'L':'M')+x(a.v1)+' '+y(a.p1)).join(' '),a=s.t<=3?s:vs[3];
 const point=vs.map((v,i)=>'<circle cx="'+x(v.v1)+'" cy="'+y(v.p1)+'" r="3" fill="#195f99"/><text x="'+(x(v.v1)+(i===3?-8:i===1?7:-7))+'" y="'+(y(v.p1)+(i===0?15:i===2?-8:-7))+'" text-anchor="'+(i===1?'start':'end')+'">'+['初期','A','B','H'][i]+'</text>').join('');
 return '<svg viewBox="0 0 390 190" role="img" aria-label="弁を閉じた加熱中の圧力体積図。弁を開放した後は加熱停止点を保持する。"><path d="M52 13V146H345" fill="none" stroke="#344658" stroke-width="1.5"/><path d="'+path+'" stroke="#195f99" stroke-width="2.4" fill="none"/><g font-size="12" fill="#263746" paint-order="stroke fill" stroke="white" stroke-width="2">'+point+'<text x="13" y="15"><tspan class="svg-math-label">p</tspan> (kPa)</text><text x="348" y="165" text-anchor="end"><tspan class="svg-math-label">v</tspan> (L)</text><text x="48" y="'+(y(p.P)+4)+'" text-anchor="end">'+f(p.P/1000,0)+'</text><text x="48" y="'+(y(p.k*p.sMax/p.S)+4)+'" text-anchor="end">'+f(p.k*p.sMax/p.S/1000,0)+'</text><text x="'+x(vs[0].v1)+'" y="162" text-anchor="middle">'+f(vs[0].v1*1000,2)+'</text><text x="'+x(vs[2].v1)+'" y="162" text-anchor="middle">'+f(vs[2].v1*1000,2)+'</text><text x="'+x(vs[3].v1)+'" y="162" text-anchor="middle">'+f(vs[3].v1*1000,2)+'</text><text x="195" y="184" text-anchor="middle">'+(s.t>3?'弁開放後：加熱停止点を表示':'弁閉鎖中の左室')+'</text></g><circle data-pv-point cx="'+x(a.v1)+'" cy="'+y(a.p1)+'" r="5" fill="#a64b21" stroke="white"/></svg>';
}
export function animation(a){
 const p=params(a.params),s=state(p,0);
 return '<section class="animation" data-animation-kind="thm-127" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="二連ピストンの加熱と弁開放"><h4>ピストンの拘束が切り替わる過程</h4><figure><div data-device>'+graphic(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">操作段階 <input data-time type="range" min="0" max="4" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(output(s))+'</output><figure><div data-graph>'+graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
