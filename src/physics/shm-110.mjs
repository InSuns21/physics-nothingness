export function params(p){
  for(const k of ['g','L','m','M','u','w','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
  if(!(p.e>0&&p.e<1)||!Number.isInteger(p.collisions)||p.collisions<2||p.collisions>12)throw new RangeError('collision parameters');
  return p;
}
export function state(p,f,e=p.e){
  params(p);if(!Number.isFinite(f)||f<0||f>1||!(e>0&&e<1))throw new RangeError('state');
  const omega=Math.sqrt(p.g/p.L),half=Math.PI/omega,z=f*(p.collisions-1),k=Math.min(p.collisions-1,Math.floor(z+1e-10)),n=k+1,phase=Math.max(0,z-k)*Math.PI,t=z*half;
  const V=(p.m*p.u-p.M*p.w)/(p.m+p.M),mu=p.m*p.M/(p.m+p.M),r=Math.pow(e,n)*(p.u+p.w),D=r/omega,d=D*Math.sin(phase),X=V/omega*Math.sin(z*Math.PI);
  const H=.5*mu*(p.u+p.w)**2*(1-Math.pow(e,2*n)),Ecom=.5*(p.m+p.M)*V*V,Erel=.5*mu*r*r;
  return {n,t,half,D,d,X,xA:X-p.M*d/(p.m+p.M),xB:X+p.m*d/(p.m+p.M),H,Ecom,Erel,V,r,omega,e};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const text=(x,y,s,math=false)=>'<text x="'+x+'" y="'+y+'" style="font-size:13px;stroke-width:1px;'+(math?"font-family:'Times New Roman','Liberation Serif',Times,serif;font-style:italic;":"")+'">'+s+'</text>';
export function output(s){return '衝突 '+s.n+' 回 ／ 時刻 '+s.t.toFixed(2)+' s ／ 最大間隔 '+(100*s.D).toFixed(2)+' cm ／ 現在の間隔 '+(100*s.d).toFixed(2)+' cm ／ 累積散逸 '+(1000*s.H).toFixed(2)+' mJ';}
export function motion(p,s){
  const scale=45/((p.u+p.w)/s.omega+Math.abs(s.V)/s.omega),pivot=210,top=18,R=110;
  const A=pivot+scale*s.xA-7,B=pivot+scale*s.xB+7,y=x=>top+Math.sqrt(R*R-(x-pivot)**2);
  return '<svg viewBox="0 0 420 168" role="img" aria-label="共通支点に下げた二振り子。水平変位を誇張して衝突の様子を表示"><path d="M165 18H255M210 18V145" stroke="#aab4be" stroke-dasharray="4 4" fill="none"/><path d="M210 18L'+A+' '+y(A)+'M210 18L'+B+' '+y(B)+'" stroke="#526575" stroke-width="2" fill="none"/><circle cx="210" cy="18" r="4" fill="#526575"/><circle cx="'+A+'" cy="'+y(A)+'" r="7" fill="#195f99"/><circle cx="'+B+'" cy="'+y(B)+'" r="7" fill="#a4521c"/>'+text(A-12,y(A)+21,'<tspan class="svg-math-upright">A</tspan>')+text(B+3,y(B)+21,'<tspan class="svg-math-upright">B</tspan>')+text(15,30,'水平変位を拡大')+text(15,48,'青：A　茶：B')+text(15,160,'点球近似（球の大きさは模式表示）')+'</svg>';
}
export function graph(p,s){
  const max=(p.u+p.w)/s.omega,px=f=>55+340*f,py=d=>173-135*d/max;
  const path=Array.from({length:241},(_,i)=>{const f=i/240;return (i?'L':'M')+px(f).toFixed(2)+' '+py(state(p,f,s.e).d).toFixed(2)}).join(' ');
  const guides=Array.from({length:p.collisions},(_,i)=>{const x=px(i/(p.collisions-1));return '<path d="M'+x+' 173V28" stroke="#c4cdd6" stroke-dasharray="3 4"/>'+text(x-4,193,String(i+1));}).join('');
  return '<svg viewBox="0 0 430 230" role="img" aria-label="衝突ごとに最大間隔が等比減少する間隔対時刻グラフ"><path d="M55 20V173H398l-7 -4m7 4 -7 4M55 20l-4 7m4 -7 4 7" fill="none" stroke="#526575"/>'+guides+'<path d="'+path+'" stroke="#195f99" stroke-width="2.5" fill="none"/><circle cx="'+px(s.t/((p.collisions-1)*s.half))+'" cy="'+py(s.d)+'" r="4" fill="#a4521c"/>'+text(6,19,'<tspan class="svg-math-label">d</tspan><tspan class="svg-math-upright"> (cm)</tspan>')+text(19,43,(max*100).toFixed(1))+text(37,177,'0')+text(60,216,'横軸：時刻（数字は衝突回数）')+text(332,216,((p.collisions-1)*s.half).toFixed(2)+' s')+'</svg>';
}
export function animation(a){
  const p=params(a.params),s=state(p,0);
  return '<section class="animation animation-focus" data-animation-kind="shm-110" data-animation="'+esc(JSON.stringify(p))+'"><h4>二振り子の反復衝突</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+motion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>リセット</button><label class="slider-label">時刻 <input type="range" data-time min="0" max="1" step="0.001" value="0"></label><label>反発係数 <select data-restitution><option value="0.25">0.25</option><option value="0.5" selected>0.50</option><option value="0.75">0.75</option></select></label></div><output data-state aria-live="off">'+esc(output(s))+'</output><figure class="animation-graph"><div data-graph>'+graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
