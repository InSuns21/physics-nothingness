// Units: cm, pF, V, nC, nJ. Parameter change is quasi-static.
export function overlapParams(p){
  const {x0,x1,width,capPerCm,voltage,duration}=p;
  if(![x0,x1,width,capPerCm,voltage,duration].every(Number.isFinite)||x0<=0||x1<=x0||x1>width||capPerCm<=0||voltage<=0||duration<=0)throw Error('invalid overlap parameters');
  return {...p};
}
export function overlapState(p,delta,mode='A'){
  if(!Number.isFinite(delta)||delta<0||delta>p.x1-p.x0||!['A','B'].includes(mode))throw Error('invalid overlap state');
  const x=p.x0+delta,C=p.capPerCm*x,Q0=p.capPerCm*p.x0*p.voltage/1000,U0=Q0*p.voltage/2;
  const Q=mode==='A'?C*p.voltage/1000:Q0,V=mode==='A'?p.voltage:1000*Q0/C,U=Q*V/2;
  const source=mode==='A'?p.voltage*(Q-Q0):0,electric=source-(U-U0);
  return {x,C,Q,V,U,source,electric,external:-electric,mode};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function overlapGraphic(p,s){
  const w=150,xf=40,xm=xf+w*(1-s.x/p.width),over=w*s.x/p.width;
  const max=Math.max(p.capPerCm*p.x1*p.voltage**2/2000,p.capPerCm*(p.x1-p.x0)*p.voltage**2/1000);
  const bars=[['静電エネルギー',s.U,'#195f99'],['電源の仕事',s.source,'#64748b'],['電気的な力の仕事',s.electric,'#9b4d19']];
  return '<svg viewBox="0 0 400 338" role="img" aria-label="二枚の極板の上面と側面、重なり長さ、静電エネルギーと仕事の変化。">'+
    '<text x="40" y="21">'+(s.mode==='A'?'電源接続（電圧一定）':'電源切離し（電荷一定）')+'</text>'+
    '<rect x="'+xf+'" y="42" width="'+w+'" height="75" fill="#e1e8ec" stroke="#435462" stroke-width="2"/>'+
    '<rect x="'+xm+'" y="42" width="'+w+'" height="75" fill="#d4e9f5" fill-opacity=".75" stroke="#195f99" stroke-width="2"/>'+
    '<rect data-overlap-area="" x="'+xm+'" y="42" width="'+over+'" height="75" fill="#83b9d6" fill-opacity=".7"/>'+
    '<path d="M'+xm+' 124V139M'+(xf+w)+' 124V139M'+xm+' 132H'+(xf+w)+'" stroke="#435462" fill="none"/><text x="'+(xm+over/2)+'" y="153" text-anchor="middle">x</text>'+
    '<text x="40" y="177">側面図</text><path d="M'+xf+' 222h'+w+'" stroke="#435462" stroke-width="5"/><path d="M'+xm+' 192h'+w+'" stroke="#195f99" stroke-width="5"/>'+
    '<path d="M'+(xm+over/2)+' 196V218" stroke="#435462" stroke-dasharray="3 2"/><text x="'+(xm+over/2+9)+'" y="211">d</text>'+
    '<text x="40" y="245">エネルギーと仕事 (nJ)</text>'+
    bars.map(([label,val,color],i)=>{const y=259+i*25;return '<text x="40" y="'+(y+13)+'">'+label+'</text><rect x="205" y="'+y+'" width="110" height="15" fill="#e8eef1"/><rect x="205" y="'+y+'" width="'+Math.max(0,val)*110/max+'" height="15" fill="'+color+'"/><text x="365" y="'+(y+13)+'" text-anchor="end">'+val.toFixed(1)+'</text>';}).join('')+'</svg>';
}
export function overlapOutput(s){return 'x = '+s.x.toFixed(2)+' cm、C = '+s.C.toFixed(1)+' pF、Q = '+s.Q.toFixed(2)+' nC、V = '+s.V.toFixed(2)+' V、U = '+s.U.toFixed(2)+' nJ、電源の仕事 = '+s.source.toFixed(2)+' nJ、電気的な力の仕事 = '+s.electric.toFixed(2)+' nJ、外力の仕事 = '+s.external.toFixed(2)+' nJ';}
export function overlapAnimation(a){
  const p=overlapParams(a.params),s=overlapState(p,0);
  return '<section class="animation" data-animation-kind="capacitor-overlap" data-animation="'+esc(JSON.stringify(p))+'" aria-label="極板の重なりと仕事の解説アニメーション"><h4>極板の重なりと仕事</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-overlap-graphic>'+overlapGraphic(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>条件 <select data-overlap-mode><option value="A">電圧一定</option><option value="B">電荷一定</option></select></label><label class="slider-label">重なりの増分 (cm)<input data-time type="range" min="0" max="'+(p.x1-p.x0)+'" step="0.01" value="0"></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button></div><output data-state aria-live="off">'+esc(overlapOutput(s))+'</output></section>';
}
