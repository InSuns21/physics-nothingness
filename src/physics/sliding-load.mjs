// Analytic, piecewise motion of a load sliding on a freely moving cart.
export function slidingParams(p){
  for(const k of ['m','M','v0','mu','g','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
  const a=p.mu*p.g,b=a*p.m/p.M,ts=p.v0/(a+b),V=p.m*p.v0/(p.m+p.M);
  if(!Number.isFinite(ts)||p.duration<ts)throw new RangeError('duration before slip stops');
  return {...p,a,b,ts,V};
}
export function slidingState(p,t){
  if(!Number.isFinite(t)||t<0||t>p.duration)throw new RangeError('t');
  const u=Math.min(t,p.ts),after=t-u;
  const vm=t>=p.ts?p.V:p.v0-p.a*u,vM=t>=p.ts?p.V:p.b*u;
  const xm=p.v0*u-p.a*u*u/2+p.V*after,xM=p.b*u*u/2+p.V*after;
  const rel=xm-xM,heat=p.mu*p.m*p.g*rel,K=(p.m*vm*vm+p.M*vM*vM)/2;
  return {t,vm,vM,vr:vm-vM,xm,xM,rel,heat,K};
}
export function slidingOutput(s){
  return 't = '+s.t.toFixed(2)+' s / 荷物 v = '+s.vm.toFixed(2)+' m/s / 台車 v = '+s.vM.toFixed(2)+' m/s / 相対変位 = '+s.rel.toFixed(2)+' m / 内部エネルギー増加 = '+s.heat.toFixed(2)+' J / 荷物変位 = '+s.xm.toFixed(2)+' m / 台車変位 = '+s.xM.toFixed(2)+' m';
}
export function slidingGeometry(p,t){
  const s=slidingState(p,t),end=slidingState(p,p.duration),scale=245/(end.xm+end.xM+1),left=20+scale*s.xM,load=left+12+scale*s.rel;
  const width=scale*end.rel+62;
  return {left,load,width,deckY:80,deckH:17,wheelR:10,wheelY:107,floorY:117,loadW:34,loadH:30};
}
export function slidingGraphic(p,t){
  const s=slidingState(p,t),g=slidingGeometry(p,t),n=x=>x.toFixed(3);
  const x=t=>54+300*t/p.duration,y=v=>170-110*v/p.v0;
  const graph=key=>'M'+n(x(0))+' '+n(y(slidingState(p,0)[key]))+'L'+n(x(p.ts))+' '+n(y(slidingState(p,p.ts)[key]))+'L'+n(x(p.duration))+' '+n(y(slidingState(p,p.duration)[key]));
  const marker=(key,color)=>'<circle cx="'+n(x(t))+'" cy="'+n(y(s[key]))+'" r="4" fill="'+color+'" stroke="white"/>';
  return '<svg viewBox="0 0 400 135" role="img" aria-label="水平抵抗のない床に接した台車と、摩擦のある荷台上を滑る荷物の同期模式図"><path d="M10 '+g.floorY+'H390" class="line"/><rect data-slide-deck x="'+n(g.left)+'" y="'+g.deckY+'" width="'+n(g.width)+'" height="'+g.deckH+'" class="cart"/><circle data-slide-wheel cx="'+n(g.left+16)+'" cy="'+g.wheelY+'" r="'+g.wheelR+'" class="wheel"/><circle cx="'+n(g.left+g.width-16)+'" cy="'+g.wheelY+'" r="'+g.wheelR+'" class="wheel"/><rect data-slide-load x="'+n(g.load)+'" y="'+(g.deckY-g.loadH)+'" width="'+g.loadW+'" height="'+g.loadH+'" fill="#e8cda9" stroke="#293941" stroke-width="2"/><text x="'+n(g.load+17)+'" y="70" text-anchor="middle">m</text><text x="'+n(g.left+g.width/2)+'" y="94" text-anchor="middle">M</text><path d="M'+n(g.load+g.loadW)+' '+g.deckY+'L'+n(g.load+g.loadW+10)+' 47" class="line thin"/><text x="'+n(g.load+g.loadW+14)+'" y="45">摩擦あり</text><text x="12" y="131">水平抵抗なし</text><text x="12" y="25">t = '+t.toFixed(2)+' s</text></svg>'
    +'<svg viewBox="0 0 400 255" role="img" aria-label="荷物、台車、相対速度のグラフ。縦の破線は現在時刻"><path d="M54 48V170H365" class="line thin"/><text x="8" y="28">v (m/s)</text><text x="365" y="212" text-anchor="end">t (s)</text><g text-anchor="end"><text x="48" y="175">0</text><text x="48" y="65">'+p.v0.toFixed(1)+'</text><text x="48" y="'+n(y(p.V)+5)+'">'+p.V.toFixed(1)+'</text></g><path d="M54 '+n(y(p.V))+'H354" stroke="#9ba5ae" stroke-dasharray="2 3"/><g text-anchor="middle"><text x="54" y="190">0</text><text x="'+n(x(p.ts))+'" y="190">'+p.ts.toFixed(1)+'</text><text x="354" y="190">'+p.duration.toFixed(1)+'</text></g><path d="'+graph('vm')+'" stroke="#195f99" stroke-width="3.6" fill="none"/><path d="'+graph('vM')+'" stroke="#9b4d19" stroke-width="2.6" stroke-dasharray="9 4" fill="none"/><path d="'+graph('vr')+'" stroke="#51753a" stroke-dasharray="5 3" stroke-width="2.6" fill="none"/><path d="M'+n(x(t))+' 48V170" stroke="#64748b" stroke-dasharray="2 3"/>'+marker('vm','#195f99')+marker('vM','#9b4d19')+marker('vr','#51753a')+'<g font-size="12"><path d="M15 237H40" stroke="#195f99" stroke-width="3"/><text x="45" y="242">荷物</text><path d="M130 237H155" stroke="#9b4d19" stroke-width="3" stroke-dasharray="9 4"/><text x="160" y="242">台車</text><path d="M240 237H265" stroke="#51753a" stroke-width="3" stroke-dasharray="5 3"/><text x="270" y="242">相対速度</text></g></svg>';
}
export function slidingAnimation(a){
  const p=slidingParams(a.params),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  return '<section class="animation" data-animation-kind="sliding-load" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="荷物と台車の解説アニメーション"><h4>滑りと速度の変化</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-sliding-graphic>'+slidingGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻（s） <input data-time type="range" min="0" max="'+p.duration+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+slidingOutput(slidingState(p,0))+'</output></section>';
}
