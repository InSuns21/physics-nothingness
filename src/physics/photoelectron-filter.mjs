// Energies in eV, voltage in V, current in microamperes.
export function photoParams(p){
  for(const k of ['photon','workA','workB','satA','satB','max','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
  if(p.photon<=Math.max(p.workA,p.workB)||p.max<Math.max(p.photon-p.workA,p.photon-p.workB))throw new RangeError('range');
  return {...p,EA:p.photon-p.workA,EB:p.photon-p.workB};
}
export function photoState(p,V){
  if(!Number.isFinite(V)||V<0||V>p.max)throw new RangeError('voltage');
  const A=p.satA*Math.max(0,1-V/p.EA),B=p.satB*Math.max(0,1-(V/p.EB)**2);
  return {V,A,B,total:A+B,fraction:(A+B)/(p.satA+p.satB)};
}
export function photoDensity(p,which,K){
  if(!['A','B'].includes(which)||!Number.isFinite(K))throw new RangeError('density');
  if(K<0||K>p['E'+which])return 0;
  return which==='A'?p.satA/p.EA:2*p.satB*K/p.EB**2;
}
export function photoOutput(s){return 'V = '+s.V.toFixed(2)+' V / A = '+s.A.toFixed(2)+' μA / B = '+s.B.toFixed(2)+' μA / 合計 = '+s.total.toFixed(2)+' μA';}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function photoGraphic(p,V){
  const s=photoState(p,V),x=k=>58+282*k/p.max,da=p.satA/p.EA,db=2*p.satB/p.EB,top=Math.max(da,db),y=k=>143-91*k/top,yy=i=>306-105*i/(p.satA+p.satB);
  const a=Math.min(p.EA,V),b=Math.min(p.EB,V),curve=which=>Array.from({length:101},(_,i)=>{const u=p.max*i/100;return (i?'L':'M')+x(u)+' '+yy(photoState(p,u)[which]);}).join('');
  return '<svg viewBox="0 0 400 355" role="img" aria-label="エネルギー分布と検出電流のグラフ。閾値より右側の分布が検出される。">'
  +'<path d="M58 39V143H348M58 193V306H348" stroke="#435462" fill="none"/>'
  +'<text x="58" y="21">分布 (μA/eV)</text><text x="58" y="184">検出電流 (μA)</text>'
  +'<path d="M'+x(a)+' 143V'+y(da)+'H'+x(p.EA)+'V143Z" fill="#93c5fd" fill-opacity=".65"/>'
  +'<path d="M'+x(b)+' 143V'+y(photoDensity(p,'B',b))+'L'+x(p.EB)+' '+y(db)+'V143Z" fill="#fca5a5" fill-opacity=".6"/>'
  +'<path d="M58 '+y(da)+'H'+x(p.EA)+'V143H348" stroke="#195f99" stroke-width="2" fill="none"/>'
  +'<path d="M58 143L'+x(p.EB)+' '+y(db)+'V143H348" stroke="#9b4d19" stroke-dasharray="6 3" stroke-width="2" fill="none"/>'
  +'<text x="350" y="50" fill="#195f99">A</text><text x="350" y="72" fill="#9b4d19">B</text>'
  +'<path d="M'+x(V)+' 39V143M'+x(V)+' 193V306" stroke="#64748b" stroke-dasharray="4 3"/>'
  +'<path d="'+curve('A')+'" stroke="#195f99" stroke-width="2" fill="none"/><path d="'+curve('B')+'" stroke="#9b4d19" stroke-dasharray="6 3" stroke-width="2" fill="none"/><path d="'+curve('total')+'" stroke="#166534" stroke-width="3" fill="none"/>'
  +'<circle data-photo-point cx="'+x(V)+'" cy="'+yy(s.total)+'" r="4" fill="#166534"/><text x="350" y="213" fill="#166534">合計</text>'
  +'<g text-anchor="end"><text x="50" y="56">'+top.toFixed(1)+'</text><text x="50" y="147">0</text><text x="50" y="205">'+(p.satA+p.satB).toFixed(0)+'</text><text x="50" y="310">0</text></g>'
  +[0,1,2,3].map(u=>'<text x="'+x(u)+'" y="158" text-anchor="middle">'+u+'</text><text x="'+x(u)+'" y="323" text-anchor="middle">'+u+'</text>').join('')
  +'<text x="390" y="174" text-anchor="end">K (eV)</text><text x="390" y="344" text-anchor="end">V (V)</text></svg>';
}
export function photoAnimation(a){
  const p=photoParams(a.params);
  return '<section class="animation" data-animation-kind="photoelectron-filter" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="光電子を減速電圧で選別する解説アニメーション"><h4>エネルギー分布と電流</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-photo-graphic>'+photoGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">減速電圧 (V)<input data-time type="range" min="0" max="'+p.max+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(photoOutput(photoState(p,0)))+'</output></section>';
}
