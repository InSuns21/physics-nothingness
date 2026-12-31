// Units: microfarads, volts, microcoulombs, microjoules.
export function pumpParams(p){
 for(const k of ['Cb','Cc','Cr','V','cycles','playSeconds'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(p.Cb<=p.Cc||!Number.isInteger(p.cycles)||p.cycles>20)throw new RangeError('geometry/cycles');
 return {...p};
}
export function pumpVoltage(p,n){const U=p.Cb*p.V/p.Cc,r=p.Cr/(p.Cc+p.Cr);return U*(1-r**n);}
export function pumpState(p,index){
 if(!Number.isInteger(index)||index<0||index>=p.cycles*4)throw new RangeError('stage');
 const n=Math.floor(index/4),stage=index%4,U=p.Cb*p.V/p.Cc,old=pumpVoltage(p,n),next=pumpVoltage(p,n+1),high=stage===1||stage===2,transferred=stage>=2,cap=high?p.Cc:p.Cb,q=transferred?p.Cc*next:p.Cb*p.V,recipient=transferred?next:old;
 const W=(p.Cb*p.V)**2*(1/p.Cc-1/p.Cb)/2,H=p.Cc*p.Cr*(U-old)**2/(2*(p.Cc+p.Cr));
 return {index,n,stage,high,cap,q,voltage:q/cap,recipient,completed:n+(transferred?1:0),W:stage>=1?W:0,H:transferred?H:0,mode:['充電終了','孤立拡張終了','移送終了','孤立戻し終了'][stage]};
}
const f=x=>x.toFixed(3).replace(/\.?0+$/,'');
export function pumpOutput(s){return '第 '+(s.n+1)+' 回 '+s.mode+' ／ 可動極板 '+f(s.voltage)+' V ／ 受取 '+f(s.recipient)+' V ／ 孤立拡張仕事 '+f(s.W)+' μJ ／ 移送熱 '+f(s.H)+' μJ';}
export function pumpMotion(p,s){
 const y=s.high?76:145,bat=s.stage===0,rec=s.stage===2;
 return '<svg viewBox="0 0 460 265" role="img" aria-label="可動極板の位置と充電または移送接点への接続"><g stroke="#435462" fill="none" stroke-width="2"><path d="M45 39V207H200V39" fill="#f2f5f7"/><rect x="48" y="197" width="149" height="10" fill="#84949e"/><rect data-piston x="48" y="'+y+'" width="149" height="10" fill="#84949e"/><rect x="113" y="16" width="19" height="'+(y-16)+'" fill="#e2e7ea"/><path d="M201 150H218M201 81H218" stroke-width="5"/><path d="M218 150H283V169M272 169H294M277 179H289M283 179V235H122V207M218 81H379V103l-10 7 20 8-20 8 10 7V157M365 157H393M365 167H393M379 167V235H283"/><path d="M122 235V244M108 244H136M114 249H130M119 254H125"/>'+(bat?'<path data-battery-contact d="M197 150H218" stroke="#1965a3" stroke-width="5"/>':'')+(rec?'<path data-recipient-contact d="M197 81H218" stroke="#a54f22" stroke-width="5"/>':'')+'</g><g font-size="13" fill="#263746"><text x="49" y="31">'+s.mode+'</text><text x="220" y="71">移送接点</text><text x="220" y="140">充電接点</text><text x="220" y="197">電池 <tspan class="svg-math-upright">'+p.V+' V</tspan></text><text x="397" y="157" class="svg-math-label">C<tspan baseline-shift="sub" class="svg-math-script">r</tspan></text><text x="342" y="190" class="svg-math-upright">'+f(s.recipient)+' V</text><text x="52" y="'+(y-7)+'" class="svg-math-upright">+'+f(s.q)+' μC</text><text x="52" y="218">固定底板</text></g></svg>';
}
export function pumpGraph(p,s){
 const X=n=>48+344*n/p.cycles,Y=v=>164-128*v/(p.Cb*p.V/p.Cc),pts=Array.from({length:p.cycles+1},(_,n)=>'<circle cx="'+X(n)+'" cy="'+Y(pumpVoltage(p,n))+'" r="4" fill="#1965a3" opacity="'+(n<=s.completed?1:.25)+'"/>').join('');
 return '<svg viewBox="0 0 460 220" role="img" aria-label="受取電圧の移送回数に対する増加と上限"><g stroke="#435462" fill="none"><path d="M48 20V164H420"/><path d="M48 36H392" stroke-dasharray="5 4"/></g>'+pts+'<circle data-voltage-point cx="'+X(s.completed)+'" cy="'+Y(s.recipient)+'" r="6" fill="#a54f22"/><g font-size="13" fill="#263746"><text x="7" y="16" class="svg-math-label">V<tspan baseline-shift="sub" class="svg-math-script">n</tspan><tspan font-style="normal"> [V]</tspan></text><text x="40" y="40" text-anchor="end" class="svg-math-upright">'+f(p.Cb*p.V/p.Cc)+'</text><text x="40" y="168" text-anchor="end" class="svg-math-upright">0</text><text x="392" y="184" text-anchor="middle" class="svg-math-upright">'+p.cycles+'</text><text x="420" y="205" text-anchor="end">移送回数 <tspan class="svg-math-label">n</tspan></text></g></svg>';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function pumpAnimation(a){
 const p=pumpParams(a.params),s=pumpState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="piston-charge-pump" data-animation="'+esc(JSON.stringify(p))+'"><h4>可動極板の反復操作</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+pumpMotion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">操作段階 <input data-time type="range" min="0" max="'+(p.cycles*4-1)+'" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(pumpOutput(s))+'</output><figure class="animation-graph"><div data-graph>'+pumpGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
