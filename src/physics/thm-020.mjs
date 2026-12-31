// Quasi-static operation parameter, not elapsed physical time.
export function thm020Params(p){
 if(!['V0','b','p1','p2','S','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.b>=1||p.p2<=p.p1)throw new RangeError('THM-020 parameters');
 const p0=p.p1*p.b**(5/3),VB1=p.V0*p.b,VA1=(3*p.V0-VB1)/2;
 return {...p,p0,VB1,VA1,Vright:3*p.V0-VA1};
}
export function thm020State(p,t){
 if(!Number.isFinite(t)||t<0||t>2)throw new RangeError('THM-020 stage');
 const locked=t>=1,pressure=locked?p.p1+(p.p2-p.p1)*(t-1):p.p0+(p.p1-p.p0)*t;
 const VB=p.V0*(p.p0/pressure)**(3/5),VA=locked?p.VA1:(3*p.V0-VB)/2,VC=3*p.V0-VA-VB;
 const pA=locked?p.p1:pressure,Q1=4.5*(Math.min(pressure,p.p1)-p.p0)*p.V0,QC2=locked?1.5*(pressure-p.p1)*p.Vright:0,F=locked?p.S*(pressure-p.p1):0;
 const WB2=locked?1.5*(pressure*VB-p.p1*p.VB1):0,UC2=locked?1.5*(pressure*VC-p.p1*p.VA1):0;
 return {t,locked,pressure,pA,VA,VB,VC,Q1,QC2,F,WB2,UC2,stage:locked?'左固定・右加熱':'両ピストン自由・対称加熱'};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const f=(v,d=1)=>v.toFixed(d);
export function thm020Output(s){return s.stage+' / A '+f(s.pA/1000)+' kPa・'+f(s.VA*1000,3)+' L / B '+f(s.pressure/1000)+' kPa・'+f(s.VB*1000,3)+' L / C '+f(s.pressure/1000)+' kPa・'+f(s.VC*1000,3)+' L / 対称加熱 '+f(s.Q1)+' J / 追加熱 '+f(s.QC2)+' J / 固定力 '+f(s.F)+' N';}
export function thm020Graphic(p,s){
 const x0=30,w=360,x1=x0+w*s.VA/(3*p.V0),x2=x0+w*(s.VA+s.VB)/(3*p.V0),x3=x0+w;
 const piston=(x,key)=>'<rect data-piston="'+key+'" x="'+(x-3)+'" y="62.5" width="6" height="81" fill="#aab8c2" stroke="#344658" stroke-width="1.5"/>';
 const heat=(x,active)=>'<path d="M'+(x-20)+' 128h8v-12h8v12h8v-12h8v12h8" stroke="'+(active?'#a64b21':'#8795a0')+'" stroke-width="2.5" fill="none"/>';
 const centers=[(x0+x1)/2,(x1+x2)/2,(x2+x3)/2];
 const label=(x,y,v)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+v+'</text>';
 return '<svg viewBox="0 0 420 178" role="img" aria-label="三室の体積と二枚のピストン、加熱と固定状態"><rect x="30" y="60" width="360" height="86" fill="#edf2f6" stroke="#344658" stroke-width="5"/><rect x="32.5" y="62.5" width="'+(x1-32.5)+'" height="81" fill="#ffedd5"/><rect x="'+x1+'" y="62.5" width="'+(x2-x1)+'" height="81" fill="#dbeafe"/><rect x="'+x2+'" y="62.5" width="'+(387.5-x2)+'" height="81" fill="#ffedd5"/>'+piston(x1,'left')+piston(x2,'right')+heat(centers[0],!s.locked)+heat(centers[2],true)+'<g stroke="#344658" fill="none"><path d="M'+x1+' 58V43M'+x2+' 58V43" stroke-width="1.5"/><rect data-lock="left" x="'+(x1-7)+'" y="34" width="14" height="9" fill="'+(s.locked?'#a64b21':'white')+'"/><rect x="'+(x2-7)+'" y="34" width="14" height="9" fill="white"/></g><g fill="#263746" font-size="13">'+label(210,18,s.stage)+label(centers[0],92,'A')+label(centers[1],92,'B')+label(centers[2],92,'C')+label(centers[0],162,s.locked?'加熱停止':'加熱')+label(centers[2],162,'加熱')+'</g></svg>';
}
export function thm020Graph(p,s){
 const x=(q)=>48+304*(q-p.p1)/(p.p2-p.p1),y=(q)=>150-105*(q-p.p1)/(p.p2-p.p1);
 const q=Math.max(p.p1,s.pressure);
 const math='font-family="Times New Roman, Liberation Serif, Times, serif" font-style="italic"';
 return '<svg viewBox="0 0 380 190" role="img" aria-label="固定後の追加熱量と固定力をそれぞれ終値で規格化したグラフ"><path d="M48 24V150H352" stroke="#344658" fill="none"/><path d="M48 45H352" stroke="#8795a0" stroke-dasharray="4 4"/><path d="M48 150L352 45" stroke="#195f99" stroke-width="2.5" fill="none"/><circle cx="'+x(q)+'" cy="'+y(q)+'" r="5" fill="#a64b21"/><g font-size="12" fill="#263746"><text x="42" y="154" text-anchor="end">0</text><text x="42" y="49" text-anchor="end">1</text><text x="48" y="167" text-anchor="middle">'+f(p.p1/1000,0)+'</text><text x="352" y="167" text-anchor="middle">'+f(p.p2/1000,0)+'</text><text x="350" y="184" text-anchor="end" '+math+'>p<tspan baseline-shift="sub" font-size="72%" font-style="normal">2</tspan><tspan font-style="normal"> (kPa)</tspan></text><text x="12" y="14">終値に対する割合（追加熱・固定力）</text></g></svg>';
}
export function thm020Animation(a){
 const p=thm020Params(a.params),s=thm020State(p,0);
 return '<section class="animation" data-animation-kind="thm-020" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="三室の加熱と片側固定"><h4>加熱と固定による圧力・体積の変化</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-thm020-graphic>'+thm020Graphic(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">操作段階 <input data-time type="range" min="0" max="2" step="0.01" value="0"></label><button type="button" data-lock-stage>左固定の瞬間</button></div><output data-state aria-live="off">'+esc(thm020Output(s))+'</output><figure><div data-thm020-graph>'+thm020Graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
