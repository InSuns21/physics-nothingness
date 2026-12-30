export function comptonState(p,angle,t){
  if(![p.lambda,p.Lambda,p.hc,angle,t].every(Number.isFinite)||p.lambda<=0||p.Lambda<=0||p.hc<=0||angle<0||angle>180||t<0||t>1)throw Error('compton parameters');
  const theta=angle*Math.PI/180,cos=Math.cos(theta),sin=angle===0||angle===180?0:Math.sin(theta),w=p.lambda+p.Lambda*(1-cos),E0=p.hc/p.lambda,E=p.hc/w,K=E0-E,rest=p.hc/p.Lambda,px=E0-E*cos,py=-E*sin,pe=Math.hypot(px,py),total=rest+K;
  const bx=px/total,by=py/total,elapsed=Math.max(0,2*t-1),before=t<.5;
  return {angle,t,w,E0,E,K,rest,px,py,pe,total,bx,by,before,photonX:before?2*t-1:elapsed*cos,photonY:before?0:elapsed*sin,electronX:elapsed*bx,electronY:elapsed*by};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function comptonGraphic(s){
  const X=x=>180+76*x,Y=y=>111-76*y;
  const path=(x,y,color)=>'<path d="M180 111L'+X(x)+' '+Y(y)+'" fill="none" stroke="'+color+'" stroke-dasharray="4 4"/>';
  const traces=s.before?'':path(s.photonX,s.photonY,'#24678b')+path(s.electronX,s.electronY,'#b45309');
  return '<svg viewBox="0 0 360 211" role="img" aria-label="入射方向を水平右向きとした光子と電子の位置。衝突後は光子が上側、電子が下側へ進む模式図"><path d="M30 111H330" fill="none" stroke="#94a3b8"/><path d="M180 23V190" fill="none" stroke="#94a3b8" stroke-dasharray="3 4"/><path d="M104 111H180" stroke="#24678b" stroke-dasharray="4 4"/>'+traces+'<circle data-compton-electron cx="'+X(s.electronX)+'" cy="'+Y(s.electronY)+'" r="7" fill="#f2d7a5" stroke="#8f5f24"/><circle data-compton-photon cx="'+X(s.photonX)+'" cy="'+Y(s.photonY)+'" r="4" fill="#24678b" stroke="#fff"/><g font-size="12" fill="#334155"><text x="26" y="18">青：光子</text><text x="124" y="18">茶：電子</text><text x="334" y="126">x</text><text x="188" y="31">y</text><text x="180" y="205" text-anchor="middle">'+(s.before?'衝突前':'衝突後')+'</text></g></svg>';
}
export function comptonOutput(s){return '散乱角 '+s.angle.toFixed(0)+'°、散乱波長 '+s.w.toFixed(2)+' pm、散乱光 '+s.E.toFixed(3)+' MeV、電子 K = '+s.K.toFixed(3)+' MeV、電子 p = '+s.pe.toFixed(3)+' MeV/c';}
export function comptonAnimation(a){const p=a.params,s=comptonState(p,90,0);return '<section class="animation" data-animation-kind="compton-scattering" data-animation="'+esc(JSON.stringify(p))+'"><p>'+esc(a.learningGoal)+'</p><figure data-compton-graphic>'+comptonGraphic(s)+'</figure><div class="controls"><label class="slider-label">散乱角（°）<input data-angle type="range" min="0" max="180" step="1" value="90"></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">経過時間（相対表示）<input data-time type="range" min="0" max="1" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(comptonOutput(s))+'</output><p class="caption">'+esc(a.caption)+'</p></section>';}
