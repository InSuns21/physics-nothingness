const positive=x=>Number.isFinite(x)&&x>0;
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function capillaryParams(p){
 if(!p||!['rho','g','gamma'].every(k=>positive(p[k])))throw Error('invalid capillary parameters');
 return p;
}
export function capillaryState(p,rmm,theta){
 p=capillaryParams(p);
 if(!positive(rmm)||!Number.isFinite(theta)||theta<0||theta>180)throw Error('invalid capillary state');
 const r=rmm/1000,c=theta===90?0:Math.cos(theta*Math.PI/180);
 const h=2*p.gamma*c/(p.rho*p.g*r),dp=p.rho*p.g*h,F=2*Math.PI*r*p.gamma*c,pressure=-Math.PI*r*r*dp;
 return {rmm,theta,h,dp,F,pressure};
}
export function capillaryGraphic(p,s){
 const max=Math.max(Math.abs(capillaryState(p,.5,0).h),1e-9),y=108-65*s.h/max;
 const half=10+5*s.rmm,x=130-half,w=2*half,curve=6*Math.cos(s.theta*Math.PI/180);
 const surface='M'+x+' '+y+' Q130 '+(y+curve)+' '+(x+w)+' '+y;
 const label=s.h>0?'上昇':s.h<0?'下降':'同じ高さ';
 const arrow=(xx,yy,dy,color)=>'<path d="M'+xx+' '+yy+'v'+dy+'m-4 '+(dy<0?6:-6)+'l4 '+(dy<0?-6:6)+' 4 '+(dy<0?6:-6)+'" stroke="'+color+'" stroke-width="2" fill="none"/>';
 const sign=Math.sign(s.F),ay=160;
 return '<svg viewBox="0 0 400 230" role="img" aria-label="管内液面と鉛直力の符号"><path d="M28 108H236V200H28Z" fill="#dceaf3"/><path d="M28 68V200H236V68" stroke="#526474" stroke-width="2" fill="none"/><path d="M'+x+' 108H'+(x+w)+'V190H'+x+'Z" fill="white"/><path data-cap-liquid d="'+surface+'V190H'+x+'Z" fill="#83b5d8"/><path d="M'+x+' 22V190M'+(x+w)+' 22V190" stroke="#526474" stroke-width="2"/><path d="M28 108H236" stroke="#195f99" stroke-dasharray="5 4"/><path d="M184 '+y+'V108M179 '+y+'h10M179 108h10" stroke="#263746" fill="none"/><g fill="#263746" font-size="14" stroke="white" stroke-width="2.5" paint-order="stroke fill"><text x="33" y="100">基準面</text><text x="192" y="'+(Math.abs(y-108)<15?86:(y+108)/2)+'">'+label+'</text><text x="95" y="15">開放細管</text><text x="249" y="35">鉛直方向の力</text><text x="249" y="60">接触線：青</text><text x="249" y="83">圧力差：橙</text><text x="249" y="109">上向きが正</text><text x="249" y="215">'+(sign===0?'両方0':'大きさは等しい')+'</text></g>'+(sign?arrow(290,ay,-sign*34,'#195f99')+arrow(343,ay,sign*34,'#a05a1b'):'<path d="M280 160H355" stroke="#526474" stroke-dasharray="3 3"/>')+'</svg>';
}
export function capillaryGraph(p,s){
 const max=capillaryState(p,.5,0).h,yy=h=>112-82*h/max,xx=inv=>48+150*inv;
 const a=capillaryState(p,.5,0).h,b=capillaryState(p,.5,120).h,selected=capillaryState(p,.5,s.theta).h;
 return '<svg viewBox="0 0 400 225" role="img" aria-label="逆半径と高さの比例関係"><path d="M48 20V200M48 112H356" stroke="#526474" fill="none"/><path d="M48 112L348 '+yy(a)+'" stroke="#195f99" fill="none"/><path d="M48 112L348 '+yy(b)+'" stroke="#a05a1b" stroke-dasharray="5 3" fill="none"/><path d="M48 112L348 '+yy(selected)+'" stroke="#263746" stroke-width="2" fill="none"/><circle data-cap-point cx="'+xx(1/s.rmm)+'" cy="'+yy(s.h)+'" r="5" fill="#263746"/><g fill="#263746" font-size="14" stroke="white" stroke-width="2.5" paint-order="stroke fill"><text x="7" y="14">h (mm)</text><text x="11" y="34">'+(max*1000).toFixed(0)+'</text><text x="28" y="116">0</text><text x="5" y="197">−'+(max*1000).toFixed(0)+'</text><text x="193" y="211">1</text><text x="344" y="211">2</text><text x="247" y="224">1/r (mm⁻¹)</text><text x="259" y="19" fill="#195f99">0°</text><text x="267" y="168" fill="#a05a1b">120°</text></g></svg>';
}
export function capillaryOutput(s){
 return 'r = '+s.rmm.toFixed(2)+' mm、θ = '+s.theta.toFixed(0)+'°、h = '+(s.h*1000).toFixed(1)+' mm、圧力差 = '+s.dp.toFixed(1)+' Pa';
}
export function capillaryAnimation(a){
 const p=capillaryParams(a.params),s=capillaryState(p,1,0);
 return '<section class="animation" data-animation-kind="capillary-rise" data-animation="'+esc(JSON.stringify(p))+'" aria-label="毛細管の液面比較"><h4>接触角と半径</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-cap-graphic>'+capillaryGraphic(p,s)+'</div></figure><div class="controls"><label>半径 <select data-cap-radius><option value="0.5">0.50 mm</option><option value="1" selected>1.00 mm</option><option value="2">2.00 mm</option></select></label><button data-play type="button" aria-pressed="false">角度を変える</button><button data-reset type="button">初期値</button><label class="slider-label">接触角 (°) <input data-time type="range" min="0" max="180" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(capillaryOutput(s))+'</output><figure><div data-cap-graph>'+capillaryGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
