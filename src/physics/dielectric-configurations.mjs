// C0 in pF; Q in nC; U in nJ. f is a volume fraction, not elapsed physical time.
export function dielectricParams(p){
  const {C0,V0,er,duration}=p;
  if(![C0,V0,er,duration].every(Number.isFinite)||C0<=0||V0<=0||er<1||duration<=0)throw Error('invalid dielectric parameters');
  return {...p};
}
export function dielectricState(p,f,mode='isolated'){
  if(!Number.isFinite(f)||f<0||f>1||!['isolated','connected'].includes(mode))throw Error('invalid dielectric state');
  const q0=p.C0*p.V0/1000;
  const values=C=>{const Q=mode==='connected'?C*p.V0/1000:q0;const V=mode==='connected'?p.V0:1000*Q/C;return {C,Q,V,U:Q*V/2};};
  return {f,mode,A:values(p.C0/(1-f+f/p.er)),B:values(p.C0*(1-f+p.er*f))};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function dielectricGraphic(s){
  const w=142,h=66,a=30,b=228,y=39;
  const plate=x=>'<path d="M'+x+' '+(y-3)+'h'+w+'M'+x+' '+(y+h+3)+'h'+w+'" stroke="#435462" stroke-width="5"/>';
  const text=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+t+'</text>';
  const rect=(x,y,w,h,k)=>'<rect data-dielectric-'+k+' x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#b9dbe8" stroke="#195f99" stroke-width="1"'+(w===0||h===0?' visibility="hidden"':'')+'/>';
  return '<svg viewBox="0 0 400 153" role="img" aria-label="配置Aは極板間の下側を、Bは左側を誘電体が占める。体積割合を共通に変える。">'+
    text(a+w/2,23,'配置 A')+text(b+w/2,23,'配置 B')+
    '<rect x="'+a+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#f5f7f9"/><rect x="'+b+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#f5f7f9"/>'+
    rect(a,y+h*(1-s.f),w,h*s.f,'a')+rect(b,y,w*s.f,h,'b')+plate(a)+plate(b)+
    text(a+w/2,126,'電圧 '+s.A.V.toFixed(2)+' V')+text(b+w/2,126,'電圧 '+s.B.V.toFixed(2)+' V')+
    '<rect x="121" y="137" width="13" height="11" fill="#b9dbe8" stroke="#195f99"/><text x="139" y="147">誘電体</text><text x="249" y="147">白：真空</text></svg>';
}
export function dielectricOutput(s){
  const fmt=x=>'C = '+x.C.toFixed(2)+' pF、Q = '+x.Q.toFixed(2)+' nC、V = '+x.V.toFixed(2)+' V、U = '+x.U.toFixed(2)+' nJ';
  return '体積割合 '+s.f.toFixed(3)+' ／ A：'+fmt(s.A)+' ／ B：'+fmt(s.B);
}
export function dielectricAnimation(a){
  const p=dielectricParams(a.params),s=dielectricState(p,0);
  return '<section class="animation" data-animation-kind="dielectric-configurations" data-animation="'+esc(JSON.stringify(p))+'" aria-label="誘電体の配置比較"><h4>誘電体の配置と電源の条件</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-dielectric-graphic>'+dielectricGraphic(s)+'</div></figure><div class="controls"><label>条件 <select data-dielectric-mode><option value="isolated">電荷一定</option><option value="connected">電圧一定</option></select></label><label class="slider-label">体積割合 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button></div><output data-state aria-live="off">'+esc(dielectricOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
