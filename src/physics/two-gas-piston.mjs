// SI units. Progress is not physical time; 0..0.5 moving, 0.5..1 fixed.
export function pistonParams(p){
  const {V0,T0,p0,A,k,a,Tfinal}=p;
  if(![V0,T0,p0,A,k,a,Tfinal].every(x=>Number.isFinite(x)&&x>0)||A*a>=V0)throw new RangeError('piston parameters');
  const nR=p0*V0/T0,VRa=V0-A*a,VLa=V0+A*a,pRa=p0*V0/VRa,pLa=pRa+k*a/A,Ta=pLa*VLa/nR;
  if(![nR,VRa,VLa,pRa,pLa,Ta].every(x=>Number.isFinite(x)&&x>0)||Tfinal<Ta)throw new RangeError('piston final temperature');
  return {...p,nR,VRa,VLa,pRa,pLa,Ta};
}
export function pistonState(p,g){
  if(!Number.isFinite(g)||g<0||g>1)throw new RangeError('progress');
  const fixed=g>=0.5,x=p.a*Math.min(1,2*g),VL=p.V0+p.A*x,VR=p.V0-p.A*x,pR=p.p0*p.V0/VR;
  const TL=fixed?p.Ta+(p.Tfinal-p.Ta)*(2*g-1):(pR+p.k*x/p.A)*VL/p.nR;
  const pL=fixed?p.nR*TL/VL:pR+p.k*x/p.A;
  const N=fixed?Math.max(0,p.A*(pL-pR)-p.k*x):0,HR=p.p0*p.V0*Math.log(p.V0/VR),Us=p.k*x*x/2,W=HR+Us,dU=1.5*p.nR*(TL-p.T0),Q=dU+W;
  return {fixed,x,VL,VR,pL,pR,TL,N,HR,Us,W,dU,Q};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function pistonOutput(s){
  return (s.fixed?'定積加熱':'ピストン移動')+' / x = '+s.x.toFixed(3)+' m / Tₗ = '+s.TL.toFixed(1)+' K / pₗ = '+(s.pL/1000).toFixed(1)+' kPa / pᵣ = '+(s.pR/1000).toFixed(1)+' kPa / N = '+s.N.toFixed(1)+' N / Q = '+s.Q.toFixed(1)+' J / W = '+s.W.toFixed(1)+' J / 右室放出熱 = '+s.HR.toFixed(1)+' J / ばね = '+s.Us.toFixed(1)+' J';
}
export function pistonGraphic(p,g){
  const s=pistonState(p,g),left=28,right=372,center=200,scale=(right-left)*p.A/(2*p.V0),x=center+scale*s.x,stop=center+scale*p.a+4;
  const springStart=x+4,step=(right-springStart-16)/12;
  let spring='M'+springStart+' 95h8';for(let i=1;i<=12;i++)spring+='L'+(springStart+8+i*step)+' '+(i===12?95:i%2?84:106);spring+='H'+right;
  const total=pistonState(p,1).Q,vals=[['左室供給熱',s.Q,'#64748b'],['左室内部 E',s.dU,'#195f99'],['右室放出熱',s.HR,'#a6642b'],['ばね E',s.Us,'#ad632b']];
  return '<svg viewBox="0 0 400 354" role="img" aria-label="ばね付きピストンの位置と左右の圧力、供給熱・内部エネルギー・右室放出熱・ばねのエネルギー。"><rect x="'+left+'" y="50" width="'+(x-left)+'" height="90" fill="#f9e8dc"/><rect x="'+x+'" y="50" width="'+(right-x)+'" height="90" fill="#e3edf6"/><path d="M28 50H372V140H28Z M28 140V166M372 140V166M12 166H388" fill="none" stroke="#344454" stroke-width="2"/><path d="M'+stop+' 50V64h12V50M'+stop+' 140V126h12V140" fill="#64748b" stroke="#344454"/><rect data-piston-body x="'+(x-4)+'" y="50" width="8" height="90" fill="#aab9c5" stroke="#344454"/><path d="'+spring+'" fill="none" stroke="#344454" stroke-width="2"/><g font-size="13" text-anchor="middle" style="paint-order:stroke;stroke:white;stroke-width:2.5px;stroke-linejoin:round;fill:#263747"><text x="'+((left+x)/2)+'" y="82">左室 '+(s.VL*1000).toFixed(1)+' L</text><text x="'+((left+x)/2)+'" y="111">'+(s.pL/1000).toFixed(1)+' kPa</text><text x="'+((x+right)/2)+'" y="76">右室 '+(s.VR*1000).toFixed(1)+' L</text><text x="'+((x+right)/2)+'" y="123">'+(s.pR/1000).toFixed(1)+' kPa</text><text x="200" y="30">'+(s.fixed?'ストッパー接触・定積':'ピストン移動')+'</text></g><path d="M200 145V154M'+(stop-4)+' 145V154M200 151H'+(stop-4)+'" stroke="#64748b"/><g font-size="12" fill="#263747"><text x="192" y="182">0</text><text x="'+(stop-8)+'" y="182">a</text></g>'
    +vals.map(([label,val,color],i)=>{const y=190+i*36;return '<text x="8" y="'+(y+14)+'" font-size="13">'+label+'</text><rect x="112" y="'+y+'" width="182" height="19" fill="#edf1f4"/><rect x="112" y="'+y+'" width="'+(182*val/total)+'" height="19" fill="'+color+'"/><text x="300" y="'+(y+14)+'" font-size="13">'+val.toFixed(1)+' J</text>';}).join('')
    +'<text x="112" y="344" font-size="12">0</text><text x="294" y="344" text-anchor="end" font-size="12">'+total.toFixed(1)+' J</text></svg>';
}
export function pistonAnimation(a){
  const p=pistonParams(a.params);
  return '<section class="animation" data-animation-kind="two-gas-piston" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="二室の気体とばね"><h4>加熱に伴う拘束の切替</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-piston-graphic>'+pistonGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><button data-contact type="button">接触時</button><label class="slider-label">進行度<input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(pistonOutput(pistonState(p,0)))+'</output></section>';
}
