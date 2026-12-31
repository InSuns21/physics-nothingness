export function ionParams(p){
 if(!['m','q','B','r0','U','d','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0))throw new RangeError('ion parameters');
 const omega=p.q*p.B/p.m,T=2*Math.PI/omega,K0=p.m*(omega*p.r0)**2/2;
 if(2*p.q*p.U>=K0||p.d>=4*p.r0)throw new RangeError('ion energy or slit');
 return {...p,omega,T,K0};
}
export function ionRadii(p,z,psi){
 if(!Number.isFinite(z)||z<0||!Number.isFinite(psi))throw new RangeError('ion phase');
 const alpha=psi-Math.PI*z,V1=p.U*Math.cos(alpha),V2=p.U*Math.cos(alpha+2*Math.PI*z);
 const K1=p.K0+p.q*V1,K2=K1+p.q*V2,r1=p.r0*Math.sqrt(K1/p.K0),r2=p.r0*Math.sqrt(K2/p.K0),s=2*(r2-p.r0),a=p.d/(4*p.r0),A=2*p.q*p.U*Math.abs(Math.cos(Math.PI*z));
 return {V1,V2,K1,K2,r1,r2,s,hit:Math.abs(s)<=p.d/2+1e-14*p.r0,all:A<=p.K0*(2*a-a*a)+1e-14*p.K0};
}
export function ionState(p,u,z,psi){
 if(!Number.isFinite(u)||u<0||u>2)throw new RangeError('ion time');
 const data=ionRadii(p,z,psi),j=u<.5?0:u<1.5?1:2,r=[p.r0,data.r1,data.r2][j],theta=2*Math.PI*(u-[0,.5,1.5][j]);
 const x=(j===0?1:-1)*r*Math.sin(theta),y=j===0?-p.r0+r*(1-Math.cos(theta)):p.r0-r*(1-Math.cos(theta));
 return {...data,u,j,r,x,y,t:u*p.T};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function ionOutput(s){return '周回数 = '+s.u.toFixed(2)+' / 半径 = '+(s.r*1000).toFixed(1)+' mm / t = '+(s.t*1e6).toFixed(2)+' μs'+(s.u===2?' / 帰還変位 = '+(Math.abs(s.s)<1e-12?0:s.s*1000).toFixed(1)+' mm / '+(s.hit?'検出':'検出せず'):'');}
export function ionGraphic(p,u,z,psi){
 const st=ionState(p,u,z,psi),points=Array.from({length:161},(_,i)=>ionState(p,i/80,z,psi)),scale=100/(1.6*p.r0),X=x=>170+scale*x,Y=y=>140+scale*y;
 const path=vs=>vs.map((v,i)=>(i?'L':'M')+X(v.x).toFixed(2)+' '+Y(v.y).toFixed(2)).join(' '),active=points.filter(v=>v.u<u).concat(st),sy=Y(-p.r0),w=scale*p.d/2;
 return '<svg viewBox="0 0 340 285" role="img" aria-label="円形磁場中の二周軌道、下側交流ギャップ、上側スリットと粒子の現在位置。"><circle cx="170" cy="140" r="115" fill="#eaf0f5" stroke="#64748b"/><path d="M170 26V254" stroke="#aab6c1" stroke-dasharray="4 4"/><path d="M167 145V250M173 145V250" stroke="#a66f24" stroke-width="1.6"/><path d="M170 '+(sy-w-11)+'V'+(sy-w)+'M170 '+(sy+w)+'V'+(sy+w+11)+'" stroke="#334155" stroke-width="3"/><path d="'+path(points)+'" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/><path d="'+path(active)+'" stroke="#195f99" stroke-width="2.3" fill="none"/><circle cx="170" cy="140" r="2" fill="#334155"/><circle data-ion-point cx="'+X(st.x)+'" cy="'+Y(st.y)+'" r="4.5" fill="#a64b21" stroke="white"/><g font-size="13" fill="#263746" paint-order="stroke fill" stroke="white" stroke-width="2"><text x="181" y="'+(sy-9)+'">X</text><text x="181" y="137">O</text><text x="183" y="242">Y</text><text x="61" y="48">⊙ <tspan class="svg-math-label">B</tspan></text><text x="170" y="275" text-anchor="middle">破線：全軌道　青：通過済み</text></g></svg>';
}
export function ionAnimation(a){
 const p=ionParams(a.params);
 return '<section class="animation" data-animation-kind="ion-return" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="荷電粒子の二周帰還"><h4>二周の帰還軌道</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-ion-graphic>'+ionGraphic(p,0,.5,Math.PI/2)+'</div></figure><div class="controls"><label>周波数比 fT <select data-ion-f><option value="0.5">0.50</option><option value="0.45">0.45</option><option value="0.4">0.40</option></select></label><label>中間位相 <select data-ion-phase><option value="1.5707963267948966">90°</option><option value="3.141592653589793">180°</option><option value="0">0°</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">初期値</button><label class="slider-label">周回数 <input data-time type="range" min="0" max="2" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(ionOutput(ionState(p,0,.5,Math.PI/2)))+'</output><p>'+esc(a.caption)+'</p></section>';
}
