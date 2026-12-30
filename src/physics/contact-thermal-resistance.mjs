// Steady 1-D heat conduction through two identical rods, one contact.
export function contactParams(p){
 if(!['A','kappa','Th','Tc','minCm','maxCm','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!Number.isFinite(p.Rc)||p.Rc<0||!(p.Th>p.Tc&&p.maxCm>p.minCm))throw new RangeError('thermal contact parameters');
 return {...p};
}
export function inferContact(A,dT,L1,L2,P1,P2){
 if(![A,dT,L1,L2,P1,P2].every(x=>Number.isFinite(x)&&x>0)||!(L2>L1&&P1>P2))throw new RangeError('measurement ordering');
 const y1=dT/P1,y2=dT/P2,slope=(y2-y1)/(L2-L1),Rc=y1-slope*L1;
 if(Rc< -1e-9)throw new RangeError('negative contact resistance');
 return {kappa:1/(A*slope),Rc:Math.max(0,Rc),slope};
}
export function contactState(p,cm){
 if(!Number.isFinite(cm)||cm<p.minCm||cm>p.maxCm)throw new RangeError('length');
 const L=cm/100,Rbulk=L/(p.kappa*p.A),R=Rbulk+p.Rc,P=(p.Th-p.Tc)/R,drop=P*Rbulk/2,jump=P*p.Rc;
 return {cm,L,R,P,drop,jump,Tminus:p.Th-drop,Tplus:p.Tc+drop,slope:-P/(p.kappa*p.A)};
}
const f=(x,n=1)=>x.toFixed(n);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function contactOutput(s){
 return '全長 '+f(s.cm)+' cm ／ 熱流率 '+f(s.P,2)+' W ／ 接合面 左 '+f(s.Tminus,2)+' K・右 '+f(s.Tplus,2)+' K ／ 接合面温度差 '+f(s.jump,2)+' K';
}
export function contactGraphic(p,s){
 const half=106*s.cm/p.maxCm,x0=180-half,x1=180+half,hot=x0-62,cold=x1;
 const w=1+3*s.P/contactState(p,p.minCm).P;
 return '<svg viewBox="0 0 360 157" role="img" aria-label="二本の同じ長さの棒と接合面、定常熱流"><g fill="#263746" font-size="13" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><rect x="'+hot+'" y="45" width="62" height="66" rx="3" fill="#f4d6c6" stroke="#344454"/><rect x="'+cold+'" y="45" width="62" height="66" rx="3" fill="#d7e9f5" stroke="#344454"/><rect x="'+x0+'" y="62" width="'+half+'" height="32" fill="#e2e9ed" stroke="#344454"/><rect x="180" y="62" width="'+half+'" height="32" fill="#e2e9ed" stroke="#344454"/><path d="M'+x0+' 54H'+x1+'V62H'+x0+'ZM'+x0+' 94H'+x1+'V102H'+x0+'Z" fill="#c7d3dc" stroke="#65798a"/><path d="M180 62V94" stroke="#a64b21" stroke-width="2.5"/><path d="M'+x0+' 78H'+(x1-5)+'l-7-5m7 5-7 5" stroke="#a64b21" stroke-width="'+w+'" fill="none"/><text x="'+(hot+31)+'" y="69" text-anchor="middle">高温端</text><text x="'+(hot+31)+'" y="88" text-anchor="middle">'+f(p.Th,0)+' K</text><text x="'+(cold+31)+'" y="69" text-anchor="middle">低温端</text><text x="'+(cold+31)+'" y="88" text-anchor="middle">'+f(p.Tc,0)+' K</text><path d="M180 54V25H209" stroke="#344454" fill="none"/><text x="211" y="27">接合面</text><text x="180" y="15" text-anchor="middle">熱流率 '+f(s.P,2)+' W</text><path d="M'+x0+' 111V138M'+x1+' 111V138M'+x0+' 131H'+x1+'" stroke="#344454" fill="none"/><text x="180" y="150" text-anchor="middle">全長 '+f(s.cm)+' cm</text></g></svg>';
}
export function contactProfile(p,s){
 const X=cm=>52+282*cm/p.maxCm,Y=T=>24+140*(p.Th-T)/(p.Th-p.Tc),mid=X(s.cm/2),end=X(s.cm);
 return '<svg viewBox="0 0 360 205" role="img" aria-label="棒内の位置と温度、接合面での温度差"><path d="M52 15V164H342" fill="none" stroke="#344454" stroke-width="1.5"/><path d="M52 24H334M52 164H334" stroke="#8795a0" stroke-dasharray="4 4" fill="none"/><path d="M52 24L'+mid+' '+Y(s.Tminus)+'L'+mid+' '+Y(s.Tplus)+'L'+end+' 164" stroke="#236b99" stroke-width="2.5" fill="none"/><path d="M'+mid+' 164V170M'+end+' 164V170" stroke="#344454"/><circle cx="'+mid+'" cy="'+Y(s.Tminus)+'" r="3" fill="white" stroke="#236b99"/><circle cx="'+mid+'" cy="'+Y(s.Tplus)+'" r="3" fill="white" stroke="#236b99"/><g font-size="13" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="7" y="12">T (K)</text><text x="45" y="28" text-anchor="end">'+f(p.Th,0)+'</text><text x="45" y="168" text-anchor="end">'+f(p.Tc,0)+'</text><text x="52" y="185" text-anchor="middle">0</text><text x="'+mid+'" y="185" text-anchor="middle">'+f(s.cm/2)+'</text><text x="'+end+'" y="185" text-anchor="middle">'+f(s.cm)+'</text><text x="345" y="200" text-anchor="end">位置 x (cm)</text><text x="340" y="14" text-anchor="end">接合面温度差 '+f(s.jump,2)+' K</text></g></svg>';
}
export function contactAnimation(a){
 const p=contactParams(a.params),s=contactState(p,p.minCm);
 return '<section class="animation animation-focus" data-animation-kind="contact-thermal-resistance" data-animation="'+esc(JSON.stringify(p))+'" aria-label="定常熱伝導の条件比較"><h4>全長の異なる定常状態の比較</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-contact-graphic>'+contactGraphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">全長 (cm) <input data-time type="range" min="'+p.minCm+'" max="'+p.maxCm+'" step="0.1" value="'+p.minCm+'"></label></div><output data-state aria-live="off">'+esc(contactOutput(s))+'</output><figure><div data-contact-profile>'+contactProfile(p,s)+'</div></figure><p>'+esc(a.caption)+'</p></section>';
}
