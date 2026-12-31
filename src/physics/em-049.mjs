export function particleParams(p){
 for(const k of ['L','M','q','Bi','s','u1','u2'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 const a=p.q*p.L*p.s/(2*p.M),v0=p.q*p.L*p.Bi/p.M;
 if(!(p.u2>p.u1&&p.u1>v0))throw new RangeError('initial tension');
 return {...p,a,v0};
}
export function particleState(p,trial,x){
 if(![1,2].includes(trial)||!Number.isFinite(x)||x<0||x>1)throw new RangeError('state');
 const u=p['u'+trial],D=u-p.v0,tStar=D/p.a,t=x*tStar,v=u+p.a*t,B=p.Bi+p.s*t,T=p.M/p.L*v*D*(1-x);
 return {t,tStar,v,B,T,theta:(u*t+p.a*t*t/2)/p.L,x,trial};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function particleOutput(s){return '時刻 '+s.t.toFixed(2)+' s ／ 速さ '+s.v.toFixed(2)+' m/s ／ 張力 '+s.T.toExponential(2)+' N'+(s.x===1?' ／ 張力消失':'');}
export function particleMotion(p,s){
 const x=190+65*Math.cos(s.theta),y=95+65*Math.sin(s.theta);
 return '<svg viewBox="0 0 380 200" role="img" aria-label="糸につながれた荷電粒子の円運動"><circle cx="190" cy="95" r="65" fill="#edf5fa" stroke="#8698a5" stroke-dasharray="4 4"/><path d="M190 95L'+x+' '+y+'" stroke="#344755" stroke-width="2" '+(s.x===1?'stroke-dasharray="4 3"':'')+'/><circle cx="190" cy="95" r="4"/><circle cx="'+x+'" cy="'+y+'" r="7" fill="#195f99"/><text x="181" y="86" font-size="14">O</text><text x="20" y="25" font-size="14">⊙ 磁場 '+s.B.toFixed(3)+' T</text><text x="190" y="188" text-anchor="middle" font-size="14">'+(s.x===1?'張力ゼロ（ここで表示終了）':'糸は張っている')+'</text></svg>';
}
export function particleGraph(p,s){
 const max=particleState(p,2,0).T, X=x=>42+310*x,Y=T=>170-132*T/max;
 const curve=trial=>Array.from({length:51},(_,i)=>{const x=i/50;return (i?'L':'M')+X(x)+' '+Y(particleState(p,trial,x).T)}).join('');
 return '<svg viewBox="0 0 380 212" role="img" aria-label="規格化時間と張力の比較"><path d="M42 30V170H352" stroke="#344755" fill="none"/><path d="'+curve(1)+'" stroke="#195f99" stroke-width="2.5" fill="none"/><path d="'+curve(2)+'" stroke="#a54f22" stroke-width="2.5" stroke-dasharray="5 3" fill="none"/><circle cx="'+X(s.x)+'" cy="'+Y(s.T)+'" r="4" fill="#263746"/><text x="42" y="20" font-size="13">張力 [N]</text><text x="12" y="43" font-size="11">'+max.toExponential(1)+'</text><text x="29" y="184" font-size="13">0</text><text x="352" y="184" font-size="13">1</text><text x="42" y="204" font-size="12" fill="#195f99">実線：試行1</text><text x="154" y="204" font-size="12" fill="#a54f22">破線：試行2</text><text x="352" y="204" text-anchor="end" font-size="12">規格化時間</text></svg>';
}
export function particleAnimation(a){
 const p=particleParams(a.params),s=particleState(p,1,0);
 return '<section class="animation animation-focus" data-animation-kind="em-049" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>張力が消えるまで</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+particleMotion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label>試行 <select data-trial><option value="1">1</option><option value="2">2</option></select></label><label class="slider-label">規格化時間 <input type="range" data-time min="0" max="1" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(particleOutput(s))+'</output><figure class="animation-graph"><div data-graph>'+particleGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
