// Slider values describe quasi-static progress, not physical time.
export function thm024Params(p){
 if(!['h0','h1','h2','S','k','T0','M','R','duration'].every(key=>Number.isFinite(p[key])&&p[key]>0)||!(p.h0<p.h1&&p.h1<p.h2))throw new RangeError('THM-024 parameters');
 const T1=p.T0*(p.h0/p.h1)**(2/3),nR=p.k*p.h1*(p.h1-p.h0)/T1,T2=p.k*p.h2*(p.h2-p.h0)/nR;
 const p0=nR*p.T0/(p.S*p.h0),W12=p.k*((p.h2-p.h0)**2-(p.h1-p.h0)**2)/2,dU=1.5*nR*(T2-T1),c=(dU+W12)/(p.M*(p.T0-T2));
 if(!(T1<T2&&T2<p.T0)||![nR,p0,W12,dU,c].every(x=>Number.isFinite(x)&&x>0))throw new RangeError('THM-024 thermal equilibrium');
 return {...p,T1,T2,nR,p0,W12,dU,c,n:nR/p.R,relative:W12/(W12+dU)};
}
export function thm024State(p,progress){
 if(!Number.isFinite(progress)||progress<0||progress>100)throw new RangeError('THM-024 progress');
 const evacuated=progress>=50,h=evacuated?p.h1+(p.h2-p.h1)*(progress-50)/50:p.h0+(p.h1-p.h0)*progress/50;
 const springForce=p.k*(h-p.h0),springEnergy=p.k*(h-p.h0)**2/2;
 const T=evacuated?p.k*h*(h-p.h0)/p.nR:p.T0*(p.h0/h)**(2/3),pressure=p.nR*T/(p.S*h),upperPressure=evacuated?0:Math.max(0,pressure-springForce/p.S);
 const W=evacuated?p.k*((h-p.h0)**2-(p.h1-p.h0)**2)/2:0;
 const Q=evacuated?1.5*p.nR*(T-p.T1)+W:0;
 const ballTemp=p.T0-Q/(p.M*p.c);
 return {progress,evacuated,h,T,pressure,upperPressure,springForce,springEnergy,W,Q,ballTemp};
}
const f=(x,n=1)=>x.toFixed(n);
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function thm024Output(s){
 return (s.evacuated?'熱交換':'排気')+' ／ 高さ '+f(s.h,3)+' m ／ 下室 '+f(s.pressure/1000)+' kPa ／ 上室 '+f(s.upperPressure/1000)+' kPa ／ 気体 '+f(s.T)+' K ／ 金属球 '+f(s.ballTemp)+' K ／ 受熱 '+f(s.Q)+' J ／ ばね '+f(s.springEnergy)+' J';
}
export function thm024Graphic(p,s){
 const bottom=228,top=18,y=bottom-155*s.h/p.h2,py=y-8,center=174;
 const spring=['M'+center+' '+top,'V'+(top+5)];
 const end=py-5,begin=top+5;
 for(let i=1;i<=12;i++)spring.push('L'+(center+(i===12?0:i%2?-12:12))+' '+(begin+(end-begin)*i/12));
 spring.push('V'+py);
 const shade=s.evacuated?'#fff':'#e9f1f9';
 return '<svg viewBox="0 0 440 255" role="img" aria-label="ばね付きピストンと金属球。高さ '+f(s.h,3)+' m、'+(s.evacuated?'上室は真空':'上室を排気中')+'">'+
 '<rect x="100" y="'+top+'" width="148" height="'+(py-top)+'" fill="'+shade+'"/><rect x="100" y="'+y+'" width="148" height="'+(bottom-y)+'" fill="#ffedd5"/>'+
 '<path d="M100 '+top+'H248V'+bottom+'H100Z" stroke="#344658" stroke-width="3" fill="none"/>'+
 '<path d="'+spring.join(' ')+'" stroke="#344658" stroke-width="2" fill="none"/><rect data-piston x="100" y="'+py+'" width="148" height="8" fill="#aab8c2" stroke="#344658" stroke-width="1.5"/>'+
 '<circle data-metal-ball cx="222" cy="220" r="8" fill="#aab8c2" stroke="#344658" stroke-width="1.5"/>'+
 '<path d="M248 40H267M291 40H309" stroke="#344658" stroke-width="2.5"/><path d="M267 33L291 47V33L267 47Z" fill="'+(s.evacuated?'#9aaebb':'#fff')+'" stroke="#344658" stroke-width="1.5"/><rect x="309" y="25" width="108" height="30" rx="3" fill="#e9eef3" stroke="#344658"/>'+
 '<path d="M100 '+y+'H62M100 '+bottom+'H62M68 '+y+'V'+bottom+'M63 '+y+'H73M63 '+bottom+'H73" stroke="#788b9c" stroke-width="1.2" fill="none"/>'+
 '<g fill="#263746" font-size="13" stroke="white" stroke-width="2" paint-order="stroke fill"><text x="363" y="44" text-anchor="middle">真空ポンプ</text><text x="280" y="65" text-anchor="middle">'+(s.evacuated?'閉':'開')+'</text><text x="108" y="37">'+(s.evacuated?'真空':'上室')+'</text><text x="109" y="'+(y+19)+'">下室</text><text x="51" y="'+((y+bottom)/2)+'" font-family="Times New Roman, Liberation Serif, serif" font-style="italic">h</text><text x="275" y="'+(py+4)+'">ピストン</text><text x="275" y="223">金属球</text></g>'+
 '<path d="M248 '+(py+4)+'H270M230 220H270" stroke="#788b9c" stroke-width="1.2" fill="none"/>'+
 (s.evacuated&&s.progress>50&&s.progress<100?'<g stroke="#a64b21" stroke-width="1.7" fill="none"><path d="M215 210l-8-15m0 0-1 7m1-7 6 3M223 209v-17m0 0-4 6m4-6 4 6"/></g>':'')+
 '</svg>';
}
export function thm024Graph(p,s){
 const X=h=>60+320*(h-p.h0)/(p.h2-p.h0),Y=v=>185-150*v/p.p0;
 const one=thm024State(p,50),two=thm024State(p,100);
 const path=Array.from({length:61},(_,i)=>{const x=thm024State(p,i*50/60);return (i?'L':'M')+X(x.h)+' '+Y(x.pressure)}).join(' ');
 return '<svg viewBox="0 0 430 238" role="img" aria-label="下室の圧力と高さのグラフ。断熱曲線と真空後の直線、現在の状態点。">'+
 '<path d="M60 20V185H400" stroke="#344658" stroke-width="1.4" fill="none"/>'+
 '<path d="M'+X(one.h)+' 185V'+Y(one.pressure)+'L'+X(two.h)+' '+Y(two.pressure)+'V185Z" fill="#fddcae"/>'+
 '<path d="'+path+'" stroke="#195f99" stroke-width="2.5" fill="none"/><path d="M'+X(one.h)+' '+Y(one.pressure)+'L'+X(two.h)+' '+Y(two.pressure)+'" stroke="#a64b21" stroke-width="2.5" fill="none"/>'+
 '<path d="M'+X(s.h)+' 185V'+Y(s.pressure)+'" stroke="#788b9c" stroke-dasharray="4 4"/><circle data-pressure-point cx="'+X(s.h)+'" cy="'+Y(s.pressure)+'" r="4.5" fill="#195f99" stroke="white" stroke-width="1.2"/>'+
 '<g font-size="13" fill="#263746" paint-order="stroke fill" stroke="white" stroke-width="2"><text x="8" y="14"><tspan font-family="Times New Roman, Liberation Serif, serif" font-style="italic">p</tspan> (kPa)</text><text x="52" y="189" text-anchor="end">0</text><text x="52" y="39" text-anchor="end">'+f(p.p0/1000,0)+'</text><text x="60" y="203" text-anchor="middle">'+f(p.h0,2)+'</text><text x="'+X(p.h1)+'" y="203" text-anchor="middle">'+f(p.h1,2)+'</text><text x="380" y="203" text-anchor="middle">'+f(p.h2,2)+'</text><text x="400" y="224" text-anchor="end"><tspan font-family="Times New Roman, Liberation Serif, serif" font-style="italic">h</tspan> (m)</text><text x="70" y="29">初期</text><text x="'+(X(p.h1)-16)+'" y="'+(Y(one.pressure)-12)+'" text-anchor="end">状態1</text><text x="381" y="'+(Y(two.pressure)-12)+'" text-anchor="end">状態2</text></g></svg>';
}
export function thm024Animation(a){
 const p=thm024Params(a.params),s=thm024State(p,0);
 return '<section class="animation animation-focus" data-animation-kind="thm-024" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="ばね付きピストンの準静的変化"><h4>排気と熱交換による高さの変化</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-thm024-graphic>'+thm024Graphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">進行度 <input data-time type="range" min="0" max="100" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(thm024Output(s))+'</output><figure><div data-thm024-graph>'+thm024Graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
