// Quasi-static sealed gas; temperature parameter, not elapsed time.
export function vesselParams(p){
 if(!['p0','rho','g','d','H','A','Vs','y0','T0','m'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.y0>=p.H||p.m<=p.rho*(p.Vs+p.A*p.y0))throw new RangeError('vessel parameters');
 const a=p.rho*p.g,b=p.p0+a*p.d,C0=p.y0*(b+a*p.y0),yStar=(p.m/p.rho-p.Vs)/p.A;
 return {...p,a,b,C0,yStar,TH:p.T0*p.H*(b+a*p.H)/C0,TStar:p.T0*yStar*(b+a*yStar)/C0,mc:p.rho*(p.Vs+p.A*p.H)};
}
export function vesselState(p,u){
 if(!Number.isFinite(u)||u<0||u>1)throw new RangeError('temperature fraction');
 const T=p.T0+u*(p.TH-p.T0),C=p.C0*T/p.T0,y=u===1?p.H:2*C/(p.b+Math.sqrt(p.b*p.b+4*p.a*C)),P=p.b+p.a*y,B=p.a*(p.Vs+p.A*y),S=p.m*p.g-B;
 return {T,y,P,B,S,V:p.A*y,atOpening:u===1};
}
export function vesselOutput(s){return 'T = '+s.T.toFixed(2)+' K / y = '+s.y.toFixed(3)+' m / p = '+(s.P/1000).toFixed(2)+' kPa / B = '+s.B.toFixed(2)+' N / S = '+s.S.toFixed(2)+' N'+(s.atOpening?' / 開口到達（密閉モデルの終点）':'');}
export function vesselGraphic(p,s){
 const top=73,scale=116/p.H,bot=top+116,y=top+scale*s.y;
 return '<svg viewBox="0 0 345 220" role="img" aria-label="固定された逆さ容器と気液界面"><path d="M20 27V208H325V27" fill="none" stroke="#344454" stroke-width="2"/><path d="M21 35H324V207H21Z" fill="#e0eff8"/><path d="M21 35H324" stroke="#397eaa" stroke-width="2"/><path d="M170 10V65" stroke="#344454" stroke-width="4"/><path d="M124 '+top+'H216V'+y+'H124Z" fill="#fff0d6"/><path d="M116 '+bot+'V65H224V'+bot+'H216V'+top+'H124V'+bot+'Z" fill="#c4c9cb" stroke="#344454" stroke-width="1.5"/><path data-vessel-interface d="M124 '+y+'H216" stroke="#397eaa" stroke-width="2"/><path d="M216 '+y+'H270M224 '+top+'H270M260 '+top+'V'+y+'M255 '+top+'H265M255 '+y+'H265" stroke="#65798a" stroke-dasharray="3 2" fill="none"/><g font-size="14" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="32" y="29">水面</text><text x="170" y="103" text-anchor="middle">気体</text><text x="170" y="204" text-anchor="middle">開口</text><text x="273" y="'+((y+top)/2+4)+'">y</text><text x="34" y="198">水</text></g></svg>';
}
export function vesselGraph(p,s){
 const S=y=>p.m*p.g-p.a*(p.Vs+p.A*y),s0=S(p.y0),sH=S(p.H),hi=Math.max(s0,0)+.3,lo=Math.min(sH,0)-.3,X=y=>52+255*(y-p.y0)/(p.H-p.y0),Y=v=>20+125*(hi-v)/(hi-lo),zero=Y(0);
 return '<svg viewBox="0 0 350 190" role="img" aria-label="支持力と気体層の高さのグラフ"><path d="M52 15V145H315M52 '+zero+'H315" stroke="#344454" fill="none"/><path d="M52 '+Y(s0)+'L307 '+Y(sH)+'" stroke="#195f99" stroke-width="2.5"/><circle data-vessel-point cx="'+X(s.y)+'" cy="'+Y(s.S)+'" r="4" fill="#195f99" stroke="white"/><g font-size="13" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="8" y="12">S (N)</text><text x="45" y="'+(zero+4)+'" text-anchor="end">0</text><text x="52" y="163" text-anchor="middle">'+p.y0.toFixed(3)+'</text><text x="307" y="163" text-anchor="middle">'+p.H.toFixed(3)+'</text><text x="315" y="184" text-anchor="end">y (m)</text></g></svg>';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function vesselAnimation(a){
 const p=vesselParams(a.params),s=vesselState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="inverted-vessel" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="水中の逆さ容器の準静的な加熱"><h4>加熱による支持力の変化</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-vessel-motion>'+vesselGraphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">温度（初期から開口到達まで） <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(vesselOutput(s))+'</output><figure class="animation-graph"><div data-vessel-graph>'+vesselGraph(p,s)+'</div><figcaption>'+esc(a.caption)+' スライダーは温度を変え、時間経過を表すものではありません。</figcaption></figure></section>';
}
