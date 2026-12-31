// Quasi-static linked pistons: the slider is displacement, not elapsed physical time.
export function thm017Params(p){
 if(!['SA','SB','P0','rho','g','V0','maxX','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!Number.isFinite(p.M)||p.M<0)throw new RangeError('THM-017 parameters');
 const H=p.P0/(p.rho*p.g),pi=p.P0+p.M*p.g/p.SA,ps=pi+p.SB/p.SA*p.P0;
 if(![H,pi,ps,p.V0/p.SA].every(Number.isFinite))throw new RangeError('THM-017 derived parameters');
 return {...p,H,pi,ps};
}
export function thm017Infer({SA,P0,rho,g},pi,x,pA){
 if(![SA,P0,rho,g,pi,x,pA].every(Number.isFinite)||SA<=0||P0<=0||rho<=0||g<=0||pi<P0||x<=0||x>P0/(rho*g)||pA<=pi)throw new RangeError('THM-017 measurement');
 return {M:(pi-P0)*SA/g,SB:(pA-pi)*SA/(rho*g*x)};
}
export function thm017State(p,x){
 if(!Number.isFinite(x)||x<0||x>p.maxX)throw new RangeError('THM-017 displacement');
 const h=Math.min(x,p.H),gap=x-h,pB=Math.max(0,p.P0-p.rho*p.g*x),pA=p.pi+p.SB/p.SA*(p.P0-pB),V=p.V0+p.SA*x;
 const W=p.pi*p.SA*x+p.SB*(p.rho*p.g*h*h/2+p.P0*gap);
 const dU=1.5*(pA*V-p.pi*p.V0);
 return {x,h,gap,pA,pB,V,W,dU,Q:W+dU};
}
const f=(v,n=1)=>v.toFixed(n);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function thm017Output(s){return '変位 '+f(s.x)+' m ／ 液面 '+f(s.h)+' m ／ 隙間 '+f(s.gap)+' m ／ A '+f(s.pA/1000)+' kPa ／ B '+f(s.pB/1000)+' kPa ／ 仕事 '+f(s.W/1000,2)+' kJ ／ 熱 '+f(s.Q/1000,2)+' kJ';}
export function thm017Graphic(p,s){
 // Same displacement scale for both pistons and the liquid surface.
 const y0=244,base=125,initial=p.V0/p.SA,dy=Math.min(6,90/(p.maxX+initial));
 const a=base-dy*(initial+s.x),b=y0-dy*s.x,liquid=y0-dy*s.h,aw=108,bw=aw*Math.min(1.35,Math.sqrt(p.SB/p.SA)),al=220-aw/2,ar=220+aw/2,bl=220-bw/2,br=220+bw/2;
 return '<svg viewBox="0 0 440 282" role="img" aria-label="上下の連結ピストンと液体の高さ。隙間 '+f(s.gap)+' m">'+
 '<rect x="67" y="'+y0+'" width="306" height="27" fill="#dbeafe"/><rect x="'+(bl+1)+'" y="'+liquid+'" width="'+(bw-2)+'" height="'+(y0-liquid+1)+'" fill="#dbeafe"/>'+
 '<rect x="'+(al+1)+'" y="'+a+'" width="'+(aw-2)+'" height="'+(base-a)+'" fill="#ffedd5"/>'+
 '<g fill="none" stroke="#344658" stroke-width="2.4"><path d="M'+al+' 14V'+base+'H'+ar+'V14M'+bl+' 139V260M'+br+' 139V260M67 232V271H373V232"/><path d="M220 '+a+'V'+(b-8)+'" stroke-width="4"/><rect x="214" y="122" width="12" height="6" fill="#65798a"/><path d="M'+(ar-10)+' 119h6v-8h-6z" fill="#a64b21"/></g>'+
 '<g fill="#aab8c2" stroke="#344658" stroke-width="1.5"><rect data-piston="A" x="'+al+'" y="'+(a-8)+'" width="'+aw+'" height="8"/><rect data-piston="B" x="'+bl+'" y="'+(b-8)+'" width="'+bw+'" height="8"/></g>'+
 '<path data-liquid-surface d="M'+bl+' '+liquid+'H'+br+'" stroke="#195f99" stroke-width="1.5"/>'+
 '<path d="M'+br+' '+y0+'H335" stroke="#8795a0" stroke-dasharray="4 4"/>'+
 '<g font-size="13" fill="#263746" paint-order="stroke fill" stroke="white" stroke-width="2"><text x="22" y="55">気体</text><path d="M58 52L'+al+' '+(base-3)+'" stroke="#8795a0" fill="none"/><text x="26" y="152">大気</text><text x="286" y="19">大気</text><text x="286" y="42">ピストン A</text><path d="M283 39L'+ar+' '+(a-4)+'" stroke="#8795a0" fill="none"/><text x="286" y="158">ピストン B</text><path d="M283 156L'+br+' '+(b-4)+'" stroke="#8795a0" fill="none"/><text x="283" y="117">ヒーター</text><path d="M279 115H'+ar+'" stroke="#8795a0"/><text x="74" y="240">外の液面</text><text x="74" y="265">水槽</text>'+
 (s.gap>0.05?'<text x="286" y="'+Math.max(181,(b+liquid)/2)+'">真空の隙間</text><path d="M282 '+Math.max(178,(b+liquid)/2-3)+'L'+br+' '+((b+liquid)/2)+'" stroke="#8795a0" fill="none"/>':'')+
 '</g></svg>';
}
export function thm017Graph(p,s){
 const X=x=>56+320*x/p.maxX,Y=q=>180-140*q/p.ps,k=Math.min(p.H,p.maxX),end=thm017State(p,p.maxX),corner=thm017State(p,k);
 const pathA='M'+X(0)+' '+Y(p.pi)+'L'+X(k)+' '+Y(corner.pA)+'L'+X(p.maxX)+' '+Y(end.pA),pathB='M'+X(0)+' '+Y(p.P0)+'L'+X(k)+' '+Y(corner.pB)+'L'+X(p.maxX)+' '+Y(end.pB);
 return '<svg viewBox="0 0 420 238" role="img" aria-label="二つの圧力の変位グラフ。現在の変位 '+f(s.x)+' m">'+
 '<path d="M56 25V180H390" fill="none" stroke="#344658"/>'+
 '<path d="'+pathA+'" stroke="#195f99" stroke-width="2.5" fill="none"/><path d="'+pathB+'" stroke="#a64b21" stroke-dasharray="7 4" stroke-width="2.5" fill="none"/>'+
 (p.H<p.maxX?'<path d="M'+X(p.H)+' 180V40" stroke="#8795a0" stroke-dasharray="4 4"/><text x="'+X(p.H)+'" y="199" text-anchor="middle" font-size="13">'+f(p.H,0)+'</text>':'')+
 '<path d="M'+X(s.x)+' 180V25" stroke="#8295a5" stroke-dasharray="3 3"/><circle data-pressure-point="A" cx="'+X(s.x)+'" cy="'+Y(s.pA)+'" r="4.5" fill="#195f99"/><circle data-pressure-point="B" cx="'+X(s.x)+'" cy="'+Y(s.pB)+'" r="4.5" fill="white" stroke="#a64b21" stroke-width="2"/>'+
 '<g fill="#263746" font-size="13" paint-order="stroke fill" stroke="white" stroke-width="2"><text x="6" y="15">p (kPa)</text><text x="49" y="184" text-anchor="end">0</text><text x="49" y="'+(Y(p.P0)+4)+'" text-anchor="end">'+f(p.P0/1000,0)+'</text><text x="49" y="44" text-anchor="end">'+f(p.ps/1000,0)+'</text><text x="56" y="199" text-anchor="middle">0</text><text x="376" y="199" text-anchor="middle">'+f(p.maxX,0)+'</text><text x="388" y="219" text-anchor="end">x (m)</text><text x="150" y="15" fill="#195f99">A（実線）</text><text x="258" y="15" fill="#a64b21">B（破線）</text></g></svg>';
}
export function thm017Animation(a){
 const p=thm017Params(a.params),s=thm017State(p,0);
 return '<section class="animation animation-focus" data-animation-kind="thm-017" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="連結ピストンの準静的な上昇"><h4>ピストンの変位と液面の上昇</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-thm017-graphic>'+thm017Graphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">変位 x (m) <input data-time type="range" min="0" max="'+p.maxX+'" step="0.1" value="0"></label></div><output data-state aria-live="off">'+esc(thm017Output(s))+'</output><figure><div data-thm017-graph>'+thm017Graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
