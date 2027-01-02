// All animation values: volts, microfarads, microcoulombs, microjoules.
export function ladderParams(p){
 for(const k of ['a','b','CA','CB','cycles','playSeconds'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(!Number.isInteger(p.cycles)||p.cycles>30)throw new RangeError('cycles');
 return {...p};
}
export function ladderZ(p,n){return (p.a+p.b)*(1-(p.CB/(p.CA+p.CB))**n);}
export function ladderState(p,index){
 if(!Number.isInteger(index)||index<0||index>=2*p.cycles)throw new RangeError('stage');
 const n=Math.floor(index/2),high=index%2===0,old=ladderZ(p,n),next=ladderZ(p,n+1);
 const z=high?old:next,input=high?p.b:-p.a;
 const A=high?p.b:input+z,B=input+z;
 const q=high?p.CA*(n===0?p.b:p.a+p.b-old):p.CB*(next-old);
 return {n,high,z,input,A,B,q,active:high?1:2};
}
function ladderDiagram(n,state=null){
 const xA=i=>i===0?60:150+180*(i-1),xB=i=>60+180*i,yt=64,yb=190,w=xB(n)+55;
 const line=(x,y,u,v)=>`<path d="M${x} ${y}L${u} ${v}"/>`;
 const capacitor=(a,b,y)=>{const m=(a+b)/2;return `<path d="M${a} ${y}H${m-5}M${m+5} ${y}H${b}M${m-5} ${y-12}V${y+12}M${m+5} ${y-12}V${y+12}"/>`};
 const diode=(x,y,u,v,id)=>{const dx=u-x,dy=v-y,l=Math.hypot(dx,dy)/2,a=Math.atan2(dy,dx)*180/Math.PI,active=state?.active===id;return `<g data-diode="${id}" stroke="${active?'#1965a3':'#435462'}" stroke-width="${active?3:2}" transform="translate(${(x+u)/2} ${(y+v)/2}) rotate(${a})"><path d="M${-l} 0H-9M8 0H${l}M8 -10V10"/><path d="M-9 -9L8 0L-9 9Z" fill="${active?'#dcecf8':'#fff'}"/></g>`};
 const node=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.2" fill="#435462" stroke="none"/>`;
 const sub=(a,i)=>`<tspan>${a}</tspan><tspan baseline-shift="sub" class="svg-math-script" font-style="normal">${i}</tspan>`;
 const v=s=>Number(s).toFixed(2).replace(/\.?0+$/,'')+' V';
 const label=(x,y,t,cls='svg-math-upright')=>`<text x="${x}" y="${y}" class="${cls}" text-anchor="middle">${t}</text>`;
 let parts=`<svg viewBox="0 0 ${w} 252" role="img" aria-label="${state?'一段回路の半周期終了時の電位と、その半周期に電荷が流れたダイオード':'二段のコンデンサー列と交互に向いたダイオード、切替電源。'}"><g stroke="#435462" stroke-width="2" fill="none"><path d="M60 64H29V105M29 149V190H60"/><rect x="8" y="105" width="42" height="44" rx="3" fill="#f2f5f7"/>`;
 for(let i=1;i<=n;i++)parts+=capacitor(xA(i-1),xA(i),yt)+capacitor(xB(i-1),xB(i),yb)+diode(xB(i-1),yb,xA(i),yt,2*i-1)+diode(xA(i),yt,xB(i),yb,2*i);
 for(let i=0;i<=n;i++)parts+=node(xA(i),yt)+node(xB(i),yb);
 parts+='</g><g fill="#263746" font-size="14">';
 parts+=`<text x="29" y="122" text-anchor="middle" font-size="12">切替</text><text x="29" y="139" text-anchor="middle" font-size="12">電源</text>`;
 parts+=label(60,45,'G'+(state?' 0 V':''))+label(60,212,sub('B',0)+(state?' '+v(state.input):''));
 for(let i=1;i<=n;i++){
  parts+=label(xA(i),45,sub('A',i)+(state?' '+v(state.A):''))+label(xB(i),212,sub('B',i)+(state?' '+v(state.B):''));
  parts+=label((xA(i-1)+xA(i))/2,18,sub('C','A'+i),'svg-math-label')+label((xB(i-1)+xB(i))/2,239,sub('C','B'+i),'svg-math-label');
 }
 return parts+'</g></svg>';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const f=x=>Number(x).toFixed(3).replace(/\.?0+$/,'');
export function ladderMotion(p,s){return ladderDiagram(1,s);}
export function ladderOutput(s){return '第 '+(s.n+1)+' 回 '+(s.high?'高い方':'低い方')+' 終了 ／ A₁ '+f(s.A)+' V ／ B₁ '+f(s.B)+' V ／ 下側電圧 '+f(s.z)+' V ／ この半周期の移動電荷 '+f(s.q)+' μC';}
export function ladderAnimation(a){
 const p=ladderParams(a.params),s=ladderState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="diode-ladder" data-animation="'+esc(JSON.stringify(p))+'"><h4>電源切替と電荷移送</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+ladderMotion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">操作段階 <input data-time type="range" min="0" max="'+(2*p.cycles-1)+'" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(ladderOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
