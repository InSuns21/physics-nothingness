// Steady DC bridge. All resistances in ohms, voltages in volts.
export function bridgeParams(p) {
 for(const key of ['E','X','Y','S','R2','RG','duration'])if(!Number.isFinite(p[key])||p[key]<=0)throw new RangeError(key);
 for(const key of ['minTick','maxTick','initialTick','denominator'])if(!Number.isInteger(p[key])||p[key]<=0)throw new RangeError(key);
 if(p.minTick>=p.maxTick||p.initialTick<p.minTick||p.initialTick>p.maxTick)throw new RangeError('tick range');
 return p;
}
export function bridgeState(p,tick,closed){
 bridgeParams(p);
 if(!Number.isInteger(tick)||tick<p.minTick||tick>p.maxTick||typeof closed!=='boolean')throw new RangeError('bridge state');
 const r=tick/p.denominator,R1=r*p.R2,Z=closed?p.X*p.S/(p.X+p.S):p.X;
 const UP=p.E*p.Y/(Z+p.Y),UQ=p.E*p.R2/(R1+p.R2);
 const RP=Z*p.Y/(Z+p.Y),RQ=R1*p.R2/(R1+p.R2);
 const I=(UP-UQ)/(p.RG+RP+RQ);
 return {r,R1,Z,UP,UQ,RP,RQ,I,VP:UP-RP*I,VQ:UQ+RQ*I,closed};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function bridgeOutput(s){
 const I=Math.abs(s.I)<1e-12?0:s.I;
 return '比 = '+s.r.toFixed(3)+' / '+(s.closed?'接続あり':'接続なし')+' / VP = '+s.VP.toFixed(3)+' V / VQ = '+s.VQ.toFixed(3)+' V / I = '+(I*1000).toFixed(2)+' mA';
}
export function bridgeGraphic(s){
 const arrow=Math.abs(s.I)<1e-12?'M252 140h16':s.I>0?'M235 140H285l-8 -5m8 5-8 5':'M285 140H235l8 -5m-8 5 8 5';
 const sw=s.closed?'M100 40V60':'M100 40L116 53';
 return '<svg viewBox="0 0 400 242" role="img" aria-label="回路と電流計。'+(s.closed?'スイッチ閉':'スイッチ開')+'。'+(Math.abs(s.I)<1e-12?'電流計は零点。':s.I>0?'電流はPからQへ。':'電流はQからPへ。')+'"><g fill="none" stroke="#334155" stroke-width="1.8"><path d="M35 102V22H340V55M35 118V208H340V177M20 102H50M25 118H45M180 22V55M180 87V115H243M277 115H340M180 115V145M180 177V208M340 87V145M100 22V40M100 60V76M100 108V115H180'+sw+'"/><rect x="88" y="76" width="24" height="32" fill="white"/><rect x="168" y="55" width="24" height="32" fill="white"/><rect x="168" y="145" width="24" height="32" fill="white"/><rect x="328" y="55" width="24" height="32" fill="white"/><rect x="328" y="145" width="24" height="32" fill="white"/><path d="M318 94L358 48m0 0-13 4m13-4-4 13"/><circle cx="260" cy="115" r="17" fill="white"/><path data-bridge-current d="'+arrow+'" stroke="#195f99" stroke-width="2.3"/></g><g fill="#334155"><circle cx="100" cy="40" r="2.4"/><circle cx="100" cy="60" r="2.4"/><circle cx="100" cy="22" r="3"/><circle cx="180" cy="22" r="3"/><circle cx="180" cy="115" r="3"/><circle cx="340" cy="115" r="3"/><circle cx="180" cy="208" r="3"/></g><g font-size="14" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:3px;stroke-linejoin:round"><text x="17" y="93">+</text><text x="17" y="136">−</text><text x="53" y="115">E</text><text x="78" y="54" text-anchor="end">K</text><text x="80" y="97" text-anchor="end">S</text><text x="159" y="75" text-anchor="end">X</text><text x="159" y="165" text-anchor="end">Y</text><text x="373" y="75" text-anchor="middle">R₁</text><text x="373" y="165" text-anchor="middle">R₂</text><text x="180" y="107" text-anchor="end">P</text><text x="340" y="107">Q</text><text x="260" y="120" text-anchor="middle">G</text><text x="260" y="156" text-anchor="middle" fill="#195f99">電流</text><text x="198" y="14" text-anchor="middle">正極側</text><text x="198" y="232" text-anchor="middle">負極側（基準電位）</text></g></svg>';
}
export function bridgeAnimation(a){
 const p=bridgeParams(a.params),s=bridgeState(p,p.initialTick,false);
 return '<section class="animation" data-animation-kind="dual-null-bridge" data-animation="'+esc(JSON.stringify(p))+'" aria-label="電流計の零点"><h4>つまみの調整と電流</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-bridge-graphic>'+bridgeGraphic(s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>初期値</button><label>スイッチ <select data-bridge-switch><option value="open">開</option><option value="closed">閉</option></select></label><label class="slider-label">つまみの比 <input type="range" data-time min="'+p.minTick+'" max="'+p.maxTick+'" step="1" value="'+p.initialTick+'" aria-valuetext="'+s.r.toFixed(3)+'"></label></div><output data-state aria-live="off">'+esc(bridgeOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
