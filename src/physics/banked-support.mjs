// Quasi-static load transfer; negative reactions signal loss of contact, not real forces.
export function bankedParams(p){
 for(const k of ['m','b','h','g','R','mu','maxSpeed','r0','gamma','yMax','minRadius','maxRadius','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(!Array.isArray(p.slopes)||!p.slopes.length||p.slopes.some(t=>!Number.isFinite(t)||t<0)||p.minRadius<=p.b||p.maxRadius<=p.minRadius)throw new RangeError('geometry');
 return {...p};
}
export function supportState(p,v,t){
 if(!Number.isFinite(v)||v<0||!Number.isFinite(t)||t<0)throw new RangeError('support state');
 const a=v*v/p.R,c=1/Math.hypot(1,t),at=(a-p.g*t)*c,an=(p.g+a*t)*c;
 const x=p.h*at/an,NA=p.m*an*(1-x/p.b)/2,NB=p.m*an*(1+x/p.b)/2,eps=1e-9*p.m*an;
 const contact=NA>=-eps&&NB>=-eps,friction=Math.abs(at)<=p.mu*an+1e-10;
 const status=!contact?'両点接触不可（'+(NA<0?'A':'B')+'側）':Math.abs(NA)<=eps?'Aの抗力がゼロ':Math.abs(NB)<=eps?'Bの抗力がゼロ':'両点接触';
 return {v,t,a,at,an,x,NA,NB,contact,friction,status};
}
export function wheelState(p,R){
 if(!Number.isFinite(R)||R<=p.b)throw new RangeError('R');
 const y=p.b*p.r0/(p.gamma*R),rA=p.r0-p.gamma*y,rB=p.r0+p.gamma*y,minR=p.b*p.r0/(p.gamma*p.yMax);
 return {R,y,rA,rB,minR,possible:y<=p.yMax+1e-12};
}
const f=(x,n=1)=>Number(x.toFixed(n)),fmt=(x,n=1)=>x.toFixed(n),A='#195f99',B='#9b4d19';
const svg=(label,body)=>'<svg viewBox="0 0 440 180" role="img" aria-label="'+label+'">'+body+'</svg>';
function arrow(x,y,h,color){return h<1?'':'<path d="M'+x+' '+y+'v-'+f(h)+'m-4 6 4 -6 4 6" fill="none" stroke="'+color+'" stroke-width="2"/>';}
export function bankedGraphic(p,mode,value,t){
 if(mode==='wheel'){
 const s=wheelState(p,value),d=32*Math.min(1.5,s.y/p.yMax);
 return svg('同軸回転体の有効半径差と必要横変位。半径差を拡大して表示。','<path d="M40 86H245" stroke="#334155" stroke-width="3"/><rect x="65" y="'+f(45+d/2)+'" width="26" height="'+f(82-d)+'" fill="'+A+'"/><rect x="195" y="'+f(45-d/2)+'" width="26" height="'+f(82+d)+'" fill="'+B+'"/><path d="M40 45H245M40 127H245" stroke="#64748b" stroke-dasharray="4 4"/><text x="44" y="19">半径差を拡大</text><text x="58" y="154">内側 A</text><text x="183" y="154">外側 B</text><text x="270" y="27">必要横変位</text><rect x="270" y="52" width="110" height="14" fill="#e2e8f0"/><rect x="270" y="52" width="'+f(110*Math.min(1,s.y/p.yMax))+'" height="14" fill="'+(s.possible?A:'#b91c1c')+'"/><path d="M380 45V74" stroke="#334155"/><text x="270" y="91">上限 '+fmt(p.yMax*1000,0)+' mm</text><text x="270" y="115">必要 '+fmt(s.y*1000,0)+' mm</text><text x="270" y="149">'+(s.possible?'範囲内':'変位上限超過')+'</text>');
 }
 const s=supportState(p,value,t),deg=-Math.atan(t)*180/Math.PI,scale=45/(p.m*p.g);
 return svg('傾斜支持面と二支持点の抗力。限界外では抗力の矢印を表示しない。','<g transform="translate(146 128) rotate('+f(deg,3)+')"><path d="M-102 0H102" stroke="#334155" stroke-width="3"/><rect x="-59" y="-65" width="118" height="51" rx="4" fill="#e2e8f0" stroke="#334155"/><path d="M-47 -14V0M47 -14V0" stroke="#334155" stroke-width="4"/><circle cx="0" cy="-40" r="4" fill="#334155"/><text x="7" y="-44">G</text><text x="-53" y="19" fill="'+A+'">A</text><text x="43" y="19" fill="'+B+'">B</text>'+(s.contact?arrow(-47,0,Math.max(0,s.NA)*scale,A)+arrow(47,0,Math.max(0,s.NB)*scale,B):'')+'</g><text x="267" y="25">外側 B →</text><text x="267" y="55" fill="'+A+'">A '+(s.contact?fmt(Math.max(0,s.NA),0)+' N':'—')+'</text><text x="267" y="83" fill="'+B+'">B '+(s.contact?fmt(Math.max(0,s.NB),0)+' N':'—')+'</text><text x="267" y="114">'+s.status+'</text><text x="267" y="143">'+(s.friction?'摩擦条件内':'摩擦条件外')+'</text>');
}
export function bankedGraph(p,mode,value,t){
 const X=u=>48+340*u,Y=u=>147-110*u;
 let lines='',dot='',extra='',label='';
 if(mode==='wheel'){
 const max=wheelState(p,p.minRadius).y;
 const points=Array.from({length:101},(_,i)=>{const u=i/100,R=p.minRadius+(p.maxRadius-p.minRadius)*u;return f(X(u))+','+f(Y(wheelState(p,R).y/max));}).join(' ');
 lines='<polyline points="'+points+'" fill="none" stroke="'+A+'" stroke-width="2"/><path d="M48 '+f(Y(p.yMax/max))+'H388" stroke="#9b4d19" stroke-dasharray="5 4"/>';
 dot='<circle cx="'+f(X((value-p.minRadius)/(p.maxRadius-p.minRadius)))+'" cy="'+f(Y(wheelState(p,value).y/max))+'" r="4" fill="'+A+'"/>';
 extra='<text x="48" y="165">'+p.minRadius+'</text><text x="388" y="165" text-anchor="end">'+p.maxRadius+' m</text><text x="55" y="33">必要変位 y</text><text x="260" y="'+f(Y(p.yMax/max)-5)+'">変位上限</text>';label='必要変位と軌道半径';
 }else{
 const max=2*p.m*(p.g+p.maxSpeed*p.maxSpeed/p.R);
 for(const [k,color] of [['NA',A],['NB',B]]){
 let d='',previous=false;
 for(let i=0;i<=100;i++){const u=i/100,s=supportState(p,p.maxSpeed*Math.sqrt(u),t);if(s.contact){d+=(previous?'L':'M')+f(X(u))+' '+f(Y(Math.max(0,s[k])/max));previous=true;}else previous=false;}
 lines+='<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="2"/>';
 }
 const s=supportState(p,value,t),u=(value/p.maxSpeed)**2;
 dot='<path d="M'+f(X(u))+' 28V147" stroke="#64748b" stroke-dasharray="3 4"/>'+(s.contact?['NA','NB'].map((k,i)=>'<circle cx="'+f(X(u))+'" cy="'+f(Y(Math.max(0,s[k])/max))+'" r="4" fill="'+[A,B][i]+'"/>').join(''):'');
 extra='<text x="48" y="165">0</text><text x="388" y="165" text-anchor="end">'+p.maxSpeed**2+' m²/s²</text><text x="48" y="24">垂直抗力 (N)</text><text x="255" y="24" fill="'+A+'">A</text><text x="305" y="24" fill="'+B+'">B</text><text x="220" y="165">v²</text>';label='ガイドありの抗力と速さの二乗。接触可能範囲のみ描画。';
 }
 return svg(label,'<path d="M48 29V147H388" stroke="#334155" fill="none"/>'+lines+dot+extra);
}
export function bankedOutput(p,mode,value,t){
 if(mode==='wheel'){const s=wheelState(p,value);return 'R = '+fmt(s.R,0)+' m / 必要変位 y = '+fmt(s.y*1000,1)+' mm / rA = '+fmt(s.rA,4)+' m / rB = '+fmt(s.rB,4)+' m / '+(s.possible?'変位範囲内':'変位上限超過');}
 const s=supportState(p,value,t);return 'v = '+fmt(s.v)+' m/s / N_A = '+(s.contact?fmt(Math.max(0,s.NA))+' N':'—')+' / N_B = '+(s.contact?fmt(Math.max(0,s.NB))+' N':'—')+' / '+s.status+' / 摩擦のみ：'+(s.friction?'摩擦条件内':'摩擦条件外');
}
export function bankedAnimation(a){
 const p=bankedParams(a.params),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;'),t=p.slopes[0];
 return '<section class="animation" data-animation-kind="banked-support" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="支持点の抗力と同軸回転体"><h4>荷重移動と必要横変位</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-banked-graphic>'+bankedGraphic(p,'support',0,t)+'</div></figure><div class="controls"><label>装置 <select data-mode><option value="support">二支持点</option><option value="wheel">同軸回転体</option></select></label><label>tan θ <select data-slope>'+p.slopes.map(t=>'<option value="'+t+'">'+t+'</option>').join('')+'</select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label"><span data-slider-label>速さ (m/s)</span> <input data-time type="range" min="0" max="'+p.maxSpeed+'" step="0.1" value="0"></label></div><output data-state aria-live="off">'+esc(bankedOutput(p,'support',0,t))+'</output><figure><div data-banked-graph>'+bankedGraph(p,'support',0,t)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
