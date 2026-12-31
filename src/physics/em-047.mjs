export function em047Params(p){
 for(const k of ['a','B','v','R1','R2'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 return {...p,F1:p.B*p.B*p.a*p.a*p.v/p.R1,F2:p.B*p.B*p.a*p.a*p.v/p.R2,maxX:4*p.a};
}
export function em047State(p,x){
 if(!Number.isFinite(x)||x<0||x>p.maxX)throw new RangeError('displacement');
 const s=x/p.a,i=s<2?1:2,d=s<2?s:s-2,enter=d<1,overlap=p.a*(enter?d:2-d),R=i===1?p.R1:p.R2,F=i===1?p.F1:p.F2;
 const I=p.B*p.a*p.v/R*(enter?-1:1),heat=p.F1*Math.min(x,2*p.a)+p.F2*Math.max(0,x-2*p.a);
 return {x,i,d,enter,overlap,flux:p.B*p.a*overlap,I,F,heat};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
export function em047Output(s){return 'R'+s.i+' ｜ '+(s.enter?'進入・時計回り':'退出・反時計回り')+' ｜ 電流 '+Math.abs(s.I).toFixed(3)+' A ｜ 外力 '+s.F.toFixed(3)+' N ｜ 熱 '+s.heat.toFixed(3)+' J';}
export function em047Graphic(p,s){
 const a=62,x0=252,dx=a*s.x/p.a;
 let loops='';
 for(let n=-3;n<=4;n++){
  const x=x0-a-2*a*n+dx;if(x+a<16||x>500)continue;
  const i=Math.abs(n)%2===0?1:2,active=x<x0+a&&x+a>x0,stroke=active?'#2563a0':'#344658';
  loops+='<rect x="'+x+'" y="70" width="'+a+'" height="'+a+'" fill="none" stroke="'+stroke+'" stroke-width="'+(active?3:2)+'"/><rect x="'+(x+20)+'" y="65" width="22" height="10" fill="white" stroke="'+stroke+'"/><text x="'+(x+31)+'" y="105" text-anchor="middle" font-family="Times New Roman,serif" font-style="italic" font-size="15" fill="#263746">R<tspan baseline-shift="sub" font-size="10">'+i+'</tspan></text>';
  if(active){const e=s.enter?x+a:x;loops+='<path d="M'+e+' 83V119l-5-7m5 7 5-7" stroke="#2563a0" stroke-width="2.5" fill="none"/><path d="M'+e+' 100h-24l7-5m-7 5 7 5" stroke="#a64b21" stroke-width="2.5" fill="none"/>';}
 }
 return '<svg viewBox="0 0 520 200" role="img" aria-label="はしごコイルの磁場通過"><rect x="252" y="28" width="62" height="132" fill="#dbeafe" stroke="#2563a0" stroke-dasharray="4 4"/><path d="M15 56H505M15 147H505" stroke="#8795a0" stroke-width="6"/><svg x="10" y="0" width="500" height="160" viewBox="10 0 500 160">'+loops+'</svg><g font-size="14" fill="#263746" stroke="white" stroke-width="2" paint-order="stroke fill"><text x="283" y="20" text-anchor="middle">磁場 ⊙</text><text x="20" y="180">青：磁場内縦辺の電流　赤：磁気力</text></g><path d="M420 177H490l-8-5m8 5-8 5" stroke="#344658" fill="none" stroke-width="1.8"/></svg>';
}
export function em047Graph(p,s){
 const X=x=>65+330*x/p.maxX,Y=F=>165-120*F/Math.max(p.F1,p.F2);
 return '<svg viewBox="0 0 420 218" role="img" aria-label="外力の変位グラフ"><path d="M65 20V165H402" stroke="#344658" fill="none"/><path d="M65 '+Y(p.F1)+'H230V'+Y(p.F2)+'H395" fill="none" stroke="#2563a0" stroke-width="2.5"/><circle data-force-point cx="'+X(s.x)+'" cy="'+Y(s.F)+'" r="5" fill="#a64b21"/><g font-size="13" fill="#263746" paint-order="stroke fill" stroke="white" stroke-width="2"><text x="60" y="'+(Y(p.F1)+4)+'" text-anchor="end">'+p.F1.toFixed(3)+'</text><text x="60" y="'+(Y(p.F2)+4)+'" text-anchor="end">'+p.F2.toFixed(3)+'</text><text x="65" y="183" text-anchor="middle">0</text><text x="230" y="183" text-anchor="middle">'+(2*p.a).toFixed(2)+'</text><text x="395" y="183" text-anchor="middle">'+p.maxX.toFixed(2)+'</text><text x="65" y="14">外力 (N)</text><text x="402" y="206" text-anchor="end">変位 (m)</text></g></svg>';
}
export function em047Animation(a){
 const p=em047Params(a.params),s=em047State(p,0);
 return '<section class="animation animation-focus" data-animation-kind="em-047" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="コイル列の磁場通過"><h4>進入・退出と抵抗の交替</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-em047-graphic>'+em047Graphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">変位 (m) <input data-time type="range" min="0" max="'+p.maxX+'" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(em047Output(s))+'</output><figure><div data-em047-graph>'+em047Graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
