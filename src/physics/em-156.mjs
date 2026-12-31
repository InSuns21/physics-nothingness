export function dielectricParams(p){
 for(const k of ['a','C','k','V','kappa','U','v1','tMax'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(p.k<=1||p.kappa<=1)throw new RangeError('ratio');
 const Q=p.C*p.V*(1+2*p.k)/(1+p.k),c=p.C*(p.kappa-1)/p.a,l=(Q/p.U-(1+p.k)*p.C)/(p.k*c),v2=p.v1/p.k;
 if(!(l>0&&l<p.a&&p.v1*p.tMax<p.a&&v2*p.tMax<l))throw new RangeError('overlap');
 return {...p,Q,c,l,v2,I:c*p.v1*p.U};
}
export function dielectricState(p,t){
 if(!Number.isFinite(t)||t<0||t>p.tMax)throw new RangeError('time');
 const x1=p.v1*t,x2=p.l-p.v2*t,C1=p.C+p.c*x1,C2=p.k*(p.C+p.c*x2),U=p.Q/(C1+C2);
 return {t,x1,x2,C1,C2,U,Q1:C1*U,Q2:C2*U,I:p.I};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function dielectricOutput(s){return '時間 '+s.t.toFixed(1)+' s ／ 電圧 '+s.U.toFixed(1)+' V ／ 電流 '+(s.I*1e12).toFixed(0)+' pA ／ C1 '+(s.Q1*1e9).toFixed(2)+' nC ／ C2 '+(s.Q2*1e9).toFixed(2)+' nC';}
export function dielectricMotion(p,s){
 const rect=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#cbdce9" stroke="#527c99"/>';
 const cap=(x,y,h,l)=>rect(x-100+100*l/p.a,y,100,h)+'<path d="M'+x+' '+y+'h100M'+x+' '+(y+h)+'h100" stroke="#344454" stroke-width="4"/>';
 return '<svg viewBox="0 0 420 150" role="img" aria-label="C1の誘電体が右へ入り、C2の誘電体が左へ出る。">'+cap(100,36,66,s.x1)+cap(310,58,22,s.x2)+'<g font-size="13" fill="#263746"><text x="120" y="22">C1</text><text x="330" y="44">C2</text><text x="110" y="128">'+(s.x1*1000).toFixed(1)+' mm</text><text x="320" y="105">'+(s.x2*1000).toFixed(1)+' mm</text></g></svg>';
}
export function dielectricGraph(p,s){
 const X=t=>48+340*t/p.tMax,Y=q=>160-140*q/p.Q,initial=dielectricState(p,0),end=dielectricState(p,p.tMax);
 const line=(key,color)=>'<path d="M48 '+Y(initial[key])+'L388 '+Y(end[key])+'" stroke="'+color+'" stroke-width="2.5" fill="none"/><circle cx="'+X(s.t)+'" cy="'+Y(s[key])+'" r="4" fill="'+color+'"/>';
 return '<svg viewBox="0 0 420 204" role="img" aria-label="電気量のグラフ。C1は直線的に増加、C2は同じ電気量だけ減少。"><path d="M48 20V160H388M'+X(s.t)+' 20V160" stroke="#64748b" fill="none" stroke-dasharray="3 3"/>'+line('Q1','#195f99')+line('Q2','#a54f22')+'<g font-size="13" fill="#263746"><text x="43" y="24" text-anchor="end">'+(p.Q*1e9).toFixed(1)+'</text><text x="43" y="164" text-anchor="end">0</text><text x="48" y="14">電気量 [nC]</text><text x="388" y="179" text-anchor="end">'+p.tMax+' s</text><text x="52" y="196" fill="#195f99">青：C1</text><text x="155" y="196" fill="#a54f22">橙：C2</text></g></svg>';
}
export function dielectricAnimation(a){
 const p=dielectricParams(a.params),s=dielectricState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="em-156" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>誘電体の同時移動</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+dielectricMotion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時間 [s] <input type="range" data-time min="0" max="'+p.tMax+'" step="0.1" value="0"></label></div><output data-state aria-live="off">'+esc(dielectricOutput(s))+'</output><figure class="animation-graph"><div data-graph>'+dielectricGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
