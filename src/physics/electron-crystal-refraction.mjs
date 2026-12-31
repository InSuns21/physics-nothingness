export function diffractionState(A,inner,angle,voltage){
  if(![A,inner,angle,voltage].every(Number.isFinite)||A<=0||inner<0||angle<0||angle>=90||voltage<=0)throw Error('electron diffraction: invalid parameters');
  const i=angle*Math.PI/180, r=Math.asin(Math.sqrt(voltage/(voltage+inner))*Math.sin(i));
  const order=Math.sqrt((voltage*Math.cos(i)**2+inner)/A);
  return {A,inner,angle,voltage,r:r*180/Math.PI,order,intensity:Math.cos(Math.PI*order)**2};
}
export function peakVoltage(A,inner,angle,n){return (A*n*n-inner)/Math.cos(angle*Math.PI/180)**2;}
export function electronParams(p){
  diffractionState(p.A,p.inner,p.angle,p.voltage);
  if(!Number.isFinite(p.maxVoltage)||p.maxVoltage<p.voltage||p.voltage<1)throw Error('electron diffraction: invalid range');
  return p;
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function electronGraphic(s,max){
  const X=v=>42+280*(v-1)/(max-1),Y=I=>265-96*I;
  const curve=Array.from({length:241},(_,j)=>{const v=1+(max-1)*j/240;return (j?'L':'M')+X(v).toFixed(2)+' '+Y(diffractionState(s.A,s.inner,s.angle,v).intensity).toFixed(2);}).join(' ');
  const i=s.angle*Math.PI/180,r=s.r*Math.PI/180, x=160, y=66, depth=39, dx=depth*Math.tan(r),dx0=32*Math.tan(i);
  const p1=x-dx0,p2=x+dx,p3=x+2*dx,p4=p3+dx0;
  return `<svg viewBox="0 0 360 312" role="img" aria-label="電子線の屈折と隣接格子面の干渉強度の電圧依存性"><rect x="16" y="66" width="328" height="66" fill="#e2e8f0"/><path d="M16 66H344M16 105H344" stroke="#64748b"/><path d="M${x} 22V123" stroke="#64748b" stroke-dasharray="4 4"/><path d="M${p1} 34L${x} 66L${p2} 105L${p3} 66L${p4} 34" stroke="#15658b" fill="none" stroke-width="2.4"/><g fill="#1e293b" font-size="12"><text x="18" y="20">真空から入射</text><text x="18" y="91">結晶</text><text x="18" y="146">二面の相対強度</text><text x="31" y="173" text-anchor="end">1</text><text x="31" y="269" text-anchor="end">0</text><text x="42" y="282" text-anchor="middle">1</text><text x="322" y="282" text-anchor="middle">${max}</text><text x="322" y="302" text-anchor="end"><tspan class="svg-math-label">V</tspan> (V)</text></g><path d="M42 169H322M42 217H322" stroke="#cbd5e1" fill="none"/><path d="M42 163V265H330" stroke="#334155" fill="none"/><path d="${curve}" stroke="#15658b" stroke-width="2" fill="none"/><circle cx="${X(s.voltage)}" cy="${Y(s.intensity)}" r="4" fill="#fff" stroke="#1e293b" stroke-width="2"/></svg>`;
}
export function electronOutput(s){return 'V = '+s.voltage.toFixed(0)+' V、屈折角 = '+s.r.toFixed(1)+'°、経路差/波長 = '+s.order.toFixed(3)+'、相対強度 = '+s.intensity.toFixed(3);}
export function electronAnimation(a){
  const p=electronParams(a.params),s=diffractionState(p.A,p.inner,p.angle,p.voltage);
  return '<section class="animation" data-animation-kind="electron-crystal-refraction" data-animation="'+esc(JSON.stringify(p))+'"><p>'+esc(a.learningGoal)+'</p><figure data-electron-graphic>'+electronGraphic(s,p.maxVoltage)+'</figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">初期値</button><label class="slider-label">加速電圧 (V) <input data-time type="range" min="1" max="'+p.maxVoltage+'" step="1" value="'+p.voltage+'"></label></div><output data-state aria-live="off">'+esc(electronOutput(s))+'</output><p class="caption">'+esc(a.caption)+'</p></section>';
}
