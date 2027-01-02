export function quadParams(p){
 if(!p||!['L','D','H'].every(k=>Number.isFinite(p[k])&&p[k]>0)||Math.abs(p.D/p.L-.5)>1e-12)throw new RangeError('quadrupole params');
 return {...p};
}
export function quadSetting(i){
 if(i===1)return {a:2,c:2};
 if(i===2)return {a:4/3,c:3};
 throw new RangeError('quadrupole setting');
}
export function quadRay(p,i,r,h,x){
 if(![1,4].includes(r)||!Number.isFinite(h)||Math.abs(h)>p.H||!Number.isFinite(x)||x<0||x>p.L+p.D)throw new RangeError('ray');
 const {a,c}=quadSetting(i),theta1=-a*h/(r*p.L),hB=h+p.L*theta1,theta2=theta1-c*hB/(r*p.D);
 return {hB,theta1,theta2,y:x<=p.L?h+x*theta1:hB+(x-p.L)*theta2};
}
export function quadState(p,i=1,offset=1,t=0){
 if(!Number.isFinite(offset)||Math.abs(offset)>1||!Number.isFinite(t)||t<0||t>1)throw new RangeError('quadrupole controls');
 const x=t*(p.L+p.D),h=offset*p.H;
 return {x,h,i,t,P:quadRay(p,i,1,h,x),Q:quadRay(p,i,4,h,x),maxB:Math.max(Math.abs(quadRay(p,i,1,p.H,p.L).hB),Math.abs(quadRay(p,i,4,p.H,p.L).hB))};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function quadGraphic(p,s){
 const X=x=>72+252*x/(p.L+p.D),Y=y=>83-45*y/p.H,base=Y(0);
 const line=(r,color,dash)=>[-1,1].map(sign=>{
  const h=s.h*sign,atB=quadRay(p,s.i,r,h,p.L).y,end=quadRay(p,s.i,r,h,p.L+p.D).y;
  return '<path d="M20 '+Y(h)+'H72L'+X(p.L)+' '+Y(atB)+'L324 '+Y(end)+'" stroke="'+color+'" stroke-width="2" fill="none" '+(dash?'stroke-dasharray="5 3"':'')+'/>'
 }).join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 170" role="img" aria-label="二種類の粒子の対称な軌道、二磁石と検出面"><g fill="#e1edf4" stroke="#536575"><rect x="68" y="24" width="8" height="118"/><rect x="'+(X(p.L)-4)+'" y="24" width="8" height="118"/></g><g stroke="#536575" fill="none"><path d="M14 '+base+'H344M324 24V142"/><path d="M'+X(s.x)+' 25V142" stroke-dasharray="3 3"/></g>'+line(1,'#17678d',false)+line(4,'#a65a2c',true)+'<circle data-p-point cx="'+X(s.x)+'" cy="'+Y(s.P.y)+'" r="4" fill="#17678d"/><circle data-q-point cx="'+X(s.x)+'" cy="'+Y(s.Q.y)+'" r="4" fill="#a65a2c" stroke="#fff"/><g fill="#263746" font-size="12"><text x="72" y="17" text-anchor="middle">A</text><text x="'+X(p.L)+'" y="17" text-anchor="middle">B</text><text x="324" y="17" text-anchor="middle">検出面</text><text x="25" y="159" fill="#17678d">実線：P</text><text x="126" y="159" fill="#a65a2c">破線：Q</text><text x="258" y="159">高さを拡大</text></g></svg>';
}
const mm=x=>Math.abs(x)<1e-12?'0.00':(1000*x).toFixed(2);
export function quadOutput(s){
 return '位置 = '+s.x.toFixed(2)+' m / P = '+mm(s.P.y)+' mm / Q = '+mm(s.Q.y)+' mm / Bでの最大幅（軸から） = '+mm(s.maxB)+' mm';
}
export function quadAnimation(a){
 const p=quadParams(a.params),s=quadState(p);
 return '<section class="animation" data-animation-kind="em-369-quadrupole" data-animation="'+esc(JSON.stringify(p))+'" aria-label="二つの磁石で粒子の軌道を比較"><h4>粒子の進む位置と高さ</h4><p>'+esc(a.learningGoal)+'</p><div data-quad-graphic>'+quadGraphic(p,s)+'</div><div class="controls"><label>磁場設定 <select data-setting><option value="1">Ⅰ（2, 2）</option><option value="2">Ⅱ（4/3, 3）</option></select></label><label class="slider-label">入射高さの比 <input data-height type="range" min="0" max="1" step="0.1" value="1"></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">進行位置 <input data-time type="range" min="0" max="1" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(quadOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
