// Quasistatic monatomic ideal-gas rectangle; the parameter is path position, not time.
export function cycleParams(raw){
 if(!['p0','V0','duration'].every(k=>Number.isFinite(raw[k])&&raw[k]>0)||!Array.isArray(raw.cycles)||raw.cycles.length!==2||!raw.cycles.every(c=>['x','y'].every(k=>Number.isFinite(c[k])&&c[k]>0)))throw new RangeError('rectangular cycle parameters');
 return {...raw,scale:raw.p0*raw.V0,maxX:Math.max(...raw.cycles.map(c=>c.x)),maxY:Math.max(...raw.cycles.map(c=>c.y))};
}
export function cycleState(p,index,t){
 const c=p.cycles[index];if(!c||!Number.isFinite(t)||t<0||t>4)throw new RangeError('cycle path position');
 const {x,y}=c,states=[[1,1],[1+x,1],[1+x,1+y],[1,1+y],[1,1]];
 const seg=Math.min(3,Math.floor(t)),f=t-seg;
 let Q=0,W=0,Qin=0,Qout=0,pr=1,vr=1;
 for(let i=0;i<=seg;i++){
  const a=states[i],b=states[i+1],u=i===seg?f:1;
  pr=a[0]+(b[0]-a[0])*u;vr=a[1]+(b[1]-a[1])*u;
  const work=(vr-a[1])*a[0]*p.scale,du=1.5*(pr*vr-a[0]*a[1])*p.scale,heat=work+du;
  Q+=heat;W+=work;Qin+=Math.max(0,heat);Qout+=Math.max(0,-heat);
 }
 return {pr,vr,p:pr*p.p0,V:vr*p.V0,Tr:pr*vr,seg,Q,W,Qin,Qout,dU:1.5*(pr*vr-1)*p.scale};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const fmt=(v,d=1)=>Math.abs(v)<1e-10?(0).toFixed(d):v.toFixed(d);
export function cycleOutput(s){return '圧力 = '+fmt(s.p/1000)+' kPa / 体積 = '+fmt(s.V*1000,2)+' L / T/T₀ = '+fmt(s.Tr,3)+' / 累積仕事 = '+fmt(s.W)+' J / 累積受熱 = '+fmt(s.Qin)+' J / 累積放熱 = '+fmt(s.Qout)+' J / ΔU = '+fmt(s.dU)+' J';}
export function cycleGraphic(p,index,s){
 const {x,y}=p.cycles[index],X=v=>245+115*v/(1+p.maxY),Y=q=>145-108*q/(1+p.maxX),piston=32+126*s.vr/(1+p.maxY),label='font-size="13" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round"';
 const heat=s.seg<2?'吸熱':'放熱',work=['固定','膨張','固定','圧縮'][s.seg];
 return '<svg viewBox="0 0 400 185" role="img" aria-label="シリンダーと圧力体積グラフの同期した状態"><rect x="32" y="42" width="'+(piston-32)+'" height="70" fill="#e1eef8"/><path d="M184 42H32V112H184" stroke="#344658" stroke-width="2" fill="none"/><rect data-cycle-piston x="'+piston+'" y="42" width="10" height="70" fill="#94a3b8" stroke="#344658"/><path d="M'+(piston+10)+' 77H'+(piston+27)+'" stroke="#344658" stroke-width="5"/><g '+label+'><text x="35" y="27">密閉気体</text><text x="34" y="139">'+work+'・'+(s.pr===1&&s.vr===1?'始点/終点':heat)+'</text><text x="34" y="158">p = '+fmt(s.p/1000)+' kPa</text><text x="34" y="175">V = '+fmt(s.V*1000,2)+' L</text></g><path d="M245 20V145H383" fill="none" stroke="#344658" stroke-width="1.5"/><rect x="'+X(1)+'" y="'+Y(1+x)+'" width="'+(X(1+y)-X(1))+'" height="'+(Y(1)-Y(1+x))+'" fill="#e2eef8" stroke="#216b99" stroke-width="2"/><path d="M'+X(1)+' '+Y(1)+'V145M'+X(1+y)+' '+Y(1)+'V145M245 '+Y(1)+'H'+X(1)+'M245 '+Y(1+x)+'H'+X(1)+'" stroke="#93a2af" stroke-dasharray="3 3" fill="none"/><circle data-cycle-point cx="'+X(s.vr)+'" cy="'+Y(s.pr)+'" r="5" fill="#a64b21" stroke="white" stroke-width="1.2"/><g '+label+'><text x="231" y="20">p</text><text x="383" y="162">V</text><text x="232" y="161">0</text><text x="'+X(1)+'" y="162" text-anchor="middle">V₀</text><text x="242" y="'+(Y(1)+4)+'" text-anchor="end">p₀</text><text x="'+(X(1)-7)+'" y="'+(Y(1+x)-7)+'" text-anchor="end">B</text><text x="'+(X(1+y)+6)+'" y="'+(Y(1+x)-7)+'">C</text><text x="'+(X(1)-7)+'" y="'+(Y(1)+15)+'" text-anchor="end">A</text><text x="'+(X(1+y)+6)+'" y="'+(Y(1)+15)+'">D</text></g></svg>';
}
export function cycleAnimation(a){
 const p=cycleParams(a.params),s=cycleState(p,0,0);
 return '<section class="animation" data-animation-kind="rectangular-cycle" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="長方形サイクルの状態比較"><h4>ピストンと圧力・体積の変化</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-cycle-graphic>'+cycleGraphic(p,0,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>操作 <select data-cycle-choice><option value="0">Ⅰ</option><option value="1">Ⅱ</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">経路の進み具合 <input data-time type="range" min="0" max="4" step="0.001" value="0"></label><button data-cycle-end type="button">一周</button></div><output data-state aria-live="off">'+esc(cycleOutput(s))+'</output></section>';
}
