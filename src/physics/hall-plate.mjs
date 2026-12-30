export function hallParams(p){
 const {n,q,w,t,I,maxB}=p;
 if(![n,q,w,t,I,maxB].every(Number.isFinite)||n<=0||q===0||w<=0||t<=0||I<=0||maxB<=0)throw new RangeError('hall params');
 return {n,q,w,t,I,maxB};
}
export function hallState(p,B,dir=1){
 if(!Number.isFinite(B)||Math.abs(B)>p.maxB||![1,-1].includes(dir))throw new RangeError('hall state');
 const I=p.I*dir,v=I/(p.n*p.q*p.w*p.t),Ex=-v*B,U=-Ex*p.w,Fm=p.q*v*B,Fe=p.q*Ex;
 return {B,I,v,Ex,U,Fm,Fe,rightCharge:B===0?0:Math.sign(Fm)*Math.sign(p.q)};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const f=(x,d)=>Math.abs(x)<0.5*10**(-d)?(0).toFixed(d):x.toFixed(d);
function arrow(x,y,dx,dy,color,attr){
 const h=Math.hypot(dx,dy);if(h<1e-8)return '';
 const X=x+dx,Y=y+dy,u=dx/h,v=dy/h;
 return '<path '+attr+' d="M'+x+' '+y+'L'+X+' '+Y+'M'+(X-7*u-4*v)+' '+(Y-7*v+4*u)+'L'+X+' '+Y+'L'+(X-7*u+4*v)+' '+(Y-7*v-4*u)+'" stroke="'+color+'" stroke-width="2" fill="none" stroke-linejoin="round"/>';
}
export function hallGraphic(p,B,dir){
 const s=hallState(p,B,dir),b=Math.sign(B),force=Math.sign(s.Fm),e=Math.sign(s.Ex),pol=s.rightCharge;
 const symbols=b===0?'': [56,164].map(y=>[85,199].map(x=>'<circle cx="'+x+'" cy="'+y+'" r="8" fill="none" stroke="#64748b"/>'+ (b>0?'<circle cx="'+x+'" cy="'+y+'" r="2" fill="#64748b"/>':'<path d="M'+(x-4)+' '+(y-4)+'l8 8m-8 0 8-8" stroke="#64748b"/>')).join('')).join('');
 const charges=pol===0?'':[82,112,142].map(y=>'<text x="69" y="'+y+'" text-anchor="middle" fill="#263746">'+(pol>0?'−':'+')+'</text><text x="215" y="'+y+'" text-anchor="middle" fill="#263746">'+(pol>0?'+':'−')+'</text>').join('');
 const X=320+80*B/p.maxB,Y=110-64*s.U/(p.I*p.maxB/(p.n*Math.abs(p.q)*p.t));
 const slope=Math.sign(dir*p.q), yLeft=110+64*slope,yRight=110-64*slope;
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 225" role="img" aria-label="定常横電圧、端の電荷、横方向の力、磁場と電位差のグラフ"><rect x="69" y="36" width="146" height="152" fill="#e5eff6" stroke="#354758" stroke-width="1.7"/>'+symbols+'<g font-size="13">'+charges+'</g><circle cx="142" cy="110" r="10" fill="white" stroke="#354758"/><text x="142" y="114" font-size="12" text-anchor="middle">'+(p.q<0?'−':'+')+'</text>'+arrow(142,110,48*force,0,'#a65b26','data-hall-magnetic=""')+arrow(142,110,-48*force,0,'#216995','data-hall-electric=""')+arrow(142,124,0,-28*Math.sign(s.v),'#64748b','data-hall-velocity=""')+arrow(142,23,0,-15*dir,'#354758','data-hall-current=""')+arrow(142,205,44*e,0,'#287b63','data-hall-field=""')+'<g stroke="#788897" fill="none"><path d="M238 110H410m-7-4 7 4-7 4M320 190V24m-4 7 4-7 4 7"/></g><path d="M240 '+yLeft+'L400 '+yRight+'" stroke="#216995" fill="none" stroke-width="2"/><circle data-hall-graph-point cx="'+X+'" cy="'+Y+'" r="4.5" fill="#a65b26"/><g font-size="12" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="65" y="27">L</text><text x="208" y="27">R</text><text x="155" y="18">I</text><text x="72" y="202">横電場</text><text x="10" y="219" fill="#216995">青：電気力</text><text x="105" y="219" fill="#a65b26">橙：磁気力</text><text x="326" y="20">U (V)</text><text x="404" y="101">B</text><text x="240" y="124" text-anchor="middle">−'+f(p.maxB,2)+'</text><text x="400" y="124" text-anchor="middle">'+f(p.maxB,2)+'</text><text x="306" y="123">0</text><text x="325" y="45">'+f(p.I*p.maxB/(p.n*Math.abs(p.q)*p.t),3)+'</text><text x="325" y="187">−'+f(p.I*p.maxB/(p.n*Math.abs(p.q)*p.t),3)+'</text></g></svg>';
}
export function hallOutput(s){return 'I = '+f(s.I,2)+' A / B = '+f(s.B,2)+' T / U = '+f(s.U,3)+' V / 横電場 '+f(s.Ex,2)+' V/m / 右端 '+(s.rightCharge===0?'偏りなし':s.rightCharge>0?'正':'負');}
export function hallAnimation(a){
 const p=hallParams(a.params),B=0,dir=1;
 return '<section class="animation" data-animation-kind="hall-plate" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="薄板の横電圧"><h4>磁場と横電圧</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-hall-graphic>'+hallGraphic(p,B,dir)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><button data-hall-reverse type="button" aria-pressed="false">電流反転</button><label class="slider-label">磁束密度（T） <input data-time type="range" min="'+(-p.maxB)+'" max="'+p.maxB+'" step="'+(p.maxB/50)+'" value="0"></label></div><output data-state aria-live="off">'+esc(hallOutput(hallState(p,B,dir)))+'</output><p>'+esc(a.caption)+'</p></section>';
}
