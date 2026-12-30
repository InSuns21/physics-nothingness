export function coupledParams(p) {
  for(const key of ['C','L','M','q0','duration']) if(!Number.isFinite(p[key])||p[key]<=0) throw new RangeError(key);
  if(p.M>=p.L) throw new RangeError('M must be less than L');
  const wp=1/Math.sqrt((p.L+p.M)*p.C),wm=1/Math.sqrt((p.L-p.M)*p.C);
  return {...p,wp,wm,Tp:2*Math.PI/wp,Tm:2*Math.PI/wm};
}
export function coupledState(p,s,mode='single') {
  if(!Number.isFinite(s)||s<0||s>1||!['single','same','opposite'].includes(mode)) throw new RangeError('state');
  const a=mode==='opposite'?0:mode==='same'?p.q0:p.q0/2,b=mode==='same'?0:mode==='opposite'?p.q0:p.q0/2;
  const t=s*p.Tp,qp=a*Math.cos(p.wp*t),qm=b*Math.cos(p.wm*t),
    ip=-a*p.wp*Math.sin(p.wp*t),im=-b*p.wm*Math.sin(p.wm*t);
  const q1=qp+qm,q2=qp-qm,i1=ip+im,i2=ip-im,
    U1=q1*q1/(2*p.C),U2=q2*q2/(2*p.C),
    UB=((p.L+p.M)*ip*ip+(p.L-p.M)*im*im);
  return {s,t,q1,q2,i1,i2,U1,U2,UB,U:U1+U2+UB,mode};
}
const fmt=x=>(Math.abs(x)<0.0005?0:x).toFixed(3);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function coupledOutput(s){
  return 't = '+fmt(s.t*1000)+' ms ／ q₁ '+fmt(s.q1*1e6)+' μC ／ q₂ '+fmt(s.q2*1e6)+' μC ／ i₁ '+fmt(s.i1*1000)+' mA ／ i₂ '+fmt(s.i2*1000)+' mA ／ 全エネルギー '+fmt(s.U*1e6)+' μJ';
}
export function coupledMotion(p,s) {
  const draw=(x,q,i,j)=>{
    const qtext=fmt(q*1e6),itext=fmt(i*1e3),chargeSign=Math.abs(q)<1e-12?0:Math.sign(q);
    const leftColor=chargeSign===0?'#435462':chargeSign<0?'#b44c24':'#195f99',rightColor=chargeSign===0?'#435462':chargeSign<0?'#195f99':'#b44c24';
    const x1=x+12,x2=x+38,dir=i>1e-9?1:i< -1e-9?-1:0;
    const a=dir===1?x1:x2,b=dir===1?x2:x1;
    return '<g transform="translate('+x+' 0)" fill="none" stroke="#435462" stroke-width="2"><path d="M49 58H0V126H73M87 126H162V58H113M49 58a8 8 0 0 1 16 0a8 8 0 0 1 16 0a8 8 0 0 1 16 0a8 8 0 0 1 16 0"/><path data-plate-left="'+j+'" d="M73 114v24" stroke="'+leftColor+'" stroke-width="3"/><path data-plate-right="'+j+'" d="M87 114v24" stroke="'+rightColor+'" stroke-width="3"/><circle cx="49" cy="43" r="3" fill="#435462" stroke="none"/></g>'+
      (dir?'<path d="M'+a+' 58H'+b+'l'+(-dir*6)+' -4m'+(dir*6)+' 4l'+(-dir*6)+' 4" fill="none" stroke="#195f99" stroke-width="2.5"/>':'')+
      '<g font-size="13" text-anchor="middle" fill="#263746" paint-order="stroke fill" stroke="white" stroke-width="2.5"><text x="'+(x+81)+'" y="35">回路'+j+'</text><text x="'+(x+81)+'" y="88">i = '+itext+' mA</text><text x="'+(x+81)+'" y="104">q = '+qtext+' μC</text></g>';
  };
  const u0=p.q0*p.q0/(2*p.C),den=s.mode==='single'?u0:2*u0;
  let x=24;
  const energy=[['#195f99',s.U1],['#a54f22',s.U2],['#687984',s.UB]].map(([color,u])=>{const width=372*u/den,rect='<rect x="'+x+'" y="157" width="'+width+'" height="15" fill="'+color+'"/>';x+=width;return rect;}).join('');
  return '<svg viewBox="0 0 420 205" role="img" aria-label="独立した二つのLC回路、電荷と電流の向き、電磁エネルギーの分配">'+draw(25,s.q1,s.i1,1)+draw(233,s.q2,s.i2,2)+'<path d="M146 45Q210 4 274 45" fill="none" stroke="#687984" stroke-dasharray="4 4"/><text x="210" y="16" text-anchor="middle" font-size="12" fill="#263746">磁気結合</text><rect x="24" y="157" width="372" height="15" stroke="#435462" fill="none"/>'+energy+'<g font-size="12" fill="#263746"><rect x="24" y="182" width="10" height="10" fill="#195f99"/><text x="39" y="192">回路1の電気</text><rect x="148" y="182" width="10" height="10" fill="#a54f22"/><text x="163" y="192">回路2の電気</text><rect x="281" y="182" width="10" height="10" fill="#687984"/><text x="296" y="192">磁気（全体）</text></g></svg>';
}
export function coupledGraph(p,s,quantity) {
  const charge=quantity==='q',norm=charge?p.q0:p.q0*p.wp;
  const lim=charge?1:Math.max(1,p.wm/p.wp);
  const get=(state,j)=>state[quantity+j]/norm;
  const X=t=>46+332*t,Y=v=>102-76*v/lim;
  const path=j=>Array.from({length:161},(_,k)=>{const t=k/160;return (k?'L':'M')+X(t).toFixed(2)+' '+Y(get(coupledState(p,t,s.mode),j)).toFixed(2);}).join(' ');
  const markers=[1,2].map((j,i)=>'<circle cx="'+X(s.s)+'" cy="'+Y(get(s,j))+'" r="4" fill="'+(i?'#a54f22':'#195f99')+'" stroke="white"/>').join('');
  const ticks=[0,.25,.5,.75,1].map(t=>'<path d="M'+X(t)+' 98v8" stroke="#435462"/><text x="'+X(t)+'" y="194" text-anchor="middle">'+t+'</text>').join('');
  return '<svg viewBox="0 0 420 226" role="img" aria-label="'+(charge?'二回路の規格化電荷':'二回路の規格化電流')+'の時間グラフ"><path d="M46 20V178H378M46 102H385M46 26H378M46 178H378" stroke="#a9b5bf" fill="none"/><path d="M'+X(s.s)+' 20V178" stroke="#687984" stroke-dasharray="3 4"/><path d="'+path(1)+'" stroke="#195f99" stroke-width="2.6" fill="none"/><path d="'+path(2)+'" stroke="#a54f22" stroke-width="2.6" stroke-dasharray="6 4" fill="none"/>'+markers+'<g font-size="12" fill="#263746" paint-order="stroke fill" stroke="white" stroke-width="2.5"><text x="10" y="30">'+Number(lim.toFixed(2))+'</text><text x="24" y="106">0</text><text x="6" y="182">−'+Number(lim.toFixed(2))+'</text><text x="47" y="14">'+(charge?'q/q₀':'i/(q₀ω₊)')+'</text>'+ticks+'<text x="378" y="211" text-anchor="end">t/T₊</text><text x="46" y="216" fill="#195f99">実線：回路1</text><text x="166" y="216" fill="#a54f22">破線：回路2</text></g></svg>';
}
export function coupledAnimation(a) {
  const p=coupledParams(a.params),s=coupledState(p,0);
  return '<section class="animation animation-focus" data-animation-kind="em-035" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>結合した二回路の振動</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+coupledMotion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時刻 t/T₊ <input type="range" data-time min="0" max="1" step="0.005" value="0"></label><label>初期充電 <select data-mode><option value="single">回路1だけ</option><option value="same">同相</option><option value="opposite">逆相</option></select></label></div><output data-state aria-live="off">'+esc(coupledOutput(s))+'</output><figure class="animation-graph"><div data-charge-graph>'+coupledGraph(p,s,'q')+'</div></figure><figure class="animation-graph"><div data-current-graph>'+coupledGraph(p,s,'i')+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
