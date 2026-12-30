// Static candidate forces; if constraints fail, no actual equilibrium is claimed.
function state(p,F){
 const {m,ML,MR,g,theta,mu}=p;
 if(![m,ML,MR,g,theta,mu,F].every(Number.isFinite)||Math.min(m,ML,MR,g)<=0||theta<=0||theta>=90||mu<0)throw RangeError("invalid wedge parameters");
 const a=theta*Math.PI/180,t=Math.tan(a),B=m*g*t;
 const HL=(B-F)/2,HR=(B+F)/2,VL=ML*g+HL/t,VR=MR*g+HR/t,CL=mu*VL,CR=mu*VR,NL=HL/Math.sin(a),NR=HR/Math.sin(a);
 const k=t>mu?1-mu/t:0;
 const L=k>0?Math.max(-B,B-2*mu*ML*g/k):-B;
 const R=k>0?Math.min(B,2*mu*MR*g/k-B):B;
 const eps=1e-9,contact=HL>=-eps&&HR>=-eps;
 return {F,B,HL,HR,VL,VR,CL,CR,NL,NR,L,R,contact,leftOK:contact&&HL<=CL+eps,rightOK:contact&&HR<=CR+eps,ok:contact&&HL<=CL+eps&&HR<=CR+eps};
}

function arrow(x,y,X,Y,color="#263746",width=2){
 if(Math.hypot(X-x,Y-y)<0.1)return "";
 const a=Math.atan2(Y-y,X-x),h=7,p=0.5;
 return `<path d="M${x} ${y}L${X} ${Y}M${X-h*Math.cos(a-p)} ${Y-h*Math.sin(a-p)}L${X} ${Y}L${X-h*Math.cos(a+p)} ${Y-h*Math.sin(a+p)}" stroke="${color}" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function setup(){
 return `<svg viewBox="0 0 440 200" role="img" aria-label="粗い水平床に離して置いた対向する二つのくさびと、その間の円柱。中心に水平力F。"><g stroke="#435565" stroke-width="1.8" stroke-linejoin="round"><path d="M68 24.5H110L211.5 126H68Z" fill="#dceaf4"/><path d="M372 24.5H330L228.5 126H372Z" fill="#f5e7d1"/><circle cx="220" cy="85" r="35" fill="#f1f4f6"/><path d="M35 126H405" fill="none"/><path d="M45 126l-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8m24-8-8 8" fill="none" stroke-width="1"/></g><circle cx="220" cy="85" r="2.8" fill="#263746"/><circle cx="195.25" cy="109.75" r="3" fill="#286c98"/><circle cx="244.75" cy="109.75" r="3" fill="#9c5e22"/>${arrow(220,85,281,85,"#8b3867")}${arrow(310,168,393,168)}<g font-size="14" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round"><text x="220" y="42" text-anchor="middle">円柱 m</text><text x="120" y="99">M<tspan baseline-shift="sub" font-size="10">L</tspan></text><text x="304" y="99">M<tspan baseline-shift="sub" font-size="10">R</tspan></text><text x="285" y="81" fill="#8b3867">F</text><text x="178" y="121">θ</text><text x="254" y="121">θ</text><text x="220" y="151" text-anchor="middle">すき間</text><text x="40" y="151">粗い床（μ）</text><text x="393" y="185" text-anchor="end">正方向 x</text></g></svg>`;
}

function fbd(p=null,s=null){
 const left="#286c98",right="#9c5e22",cx=220,cy=90;
 const l=s?Math.max(0,s.NL)*2.3:58,r=s?Math.max(0,s.NR)*2.3:58,F=s?s.F*2.3:45,w=s?p.m*p.g*2.3:58;
 const a=p?p.theta*Math.PI/180:Math.PI/4,dx=Math.sin(a),dy=Math.cos(a);
 return `<svg viewBox="0 0 440 190" role="img" aria-label="円柱の自由物体図。左右の斜面の法線力、重力、水平外力。"><circle cx="${cx}" cy="${cy}" r="5" fill="#526474"/>${arrow(cx,cy,cx+l*dx,cy-l*dy,left)}${arrow(cx,cy,cx-r*dx,cy-r*dy,right)}${arrow(cx,cy,cx,cy+w)}${arrow(cx,cy,cx+F,cy,"#8b3867")}<g font-size="14" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round"><text x="306" y="28" fill="${left}">N<tspan baseline-shift="sub" font-size="10">L</tspan>${s?" = "+s.NL.toFixed(2)+" N":""}</text><text x="10" y="28" fill="${right}">N<tspan baseline-shift="sub" font-size="10">R</tspan>${s?" = "+s.NR.toFixed(2)+" N":""}</text><text x="220" y="175" text-anchor="middle">mg${s?" = "+(p.m*p.g).toFixed(1)+" N":""}</text><text x="220" y="70" text-anchor="middle" fill="#8b3867">F${s?" = "+s.F.toFixed(1)+" N":""}</text><text x="220" y="15" text-anchor="middle">円柱に働く力</text></g></svg>`;
}

function wedgeFbd(){
 return `<svg viewBox="0 0 440 170" role="img" aria-label="左くさびと右くさびの自由物体図。円柱からの反力、重力、床垂直抗力と内向きの静止摩擦。"><g fill="#dceaf4" stroke="#435565"><rect x="60" y="65" width="100" height="50" rx="3"/><rect x="280" y="65" width="100" height="50" rx="3" fill="#f5e7d1"/></g>${arrow(110,90,65,135,"#286c98")}${arrow(330,90,375,135,"#9c5e22")}${arrow(110,90,110,38)}${arrow(330,90,330,38)}${arrow(110,90,110,149)}${arrow(330,90,330,149)}${arrow(110,90,185,90,"#286c98")}${arrow(330,90,255,90,"#9c5e22")}<g fill="#263746" font-size="13" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="110" y="17" text-anchor="middle">左くさび</text><text x="330" y="17" text-anchor="middle">右くさび</text><text x="115" y="38">V<tspan baseline-shift="sub" font-size="10">L</tspan></text><text x="335" y="38">V<tspan baseline-shift="sub" font-size="10">R</tspan></text><text x="115" y="157">M<tspan baseline-shift="sub" font-size="10">L</tspan>g</text><text x="335" y="157">M<tspan baseline-shift="sub" font-size="10">R</tspan>g</text><text x="23" y="145">N<tspan baseline-shift="sub" font-size="10">L</tspan></text><text x="390" y="145">N<tspan baseline-shift="sub" font-size="10">R</tspan></text><text x="176" y="81">H<tspan baseline-shift="sub" font-size="10">L</tspan></text><text x="244" y="81" text-anchor="end">H<tspan baseline-shift="sub" font-size="10">R</tspan></text></g></svg>`;
}

function graph(p,F=null){
 const z=state(p,0),B=z.B,X=v=>54+288*(v+B)/(2*B),end=[state(p,-B),state(p,B)],max=Math.max(...end.flatMap(s=>[s.HL,s.HR,s.CL,s.CR]))*1.14,Y=v=>169-130*v/max;
 const plot=(k,c,d)=>`<path d="M${X(-B)} ${Y(end[0][k])}L${X(B)} ${Y(end[1][k])}" stroke="${c}" stroke-width="2.3" ${d?'stroke-dasharray="6 4"':""} fill="none"/>`;
 const shade=z.L<=z.R?`<rect x="${X(z.L)}" y="39" width="${X(z.R)-X(z.L)}" height="130" fill="#e1f0e5"/>`:"";
 const ticks=[-B,0,B],yt=[0,10,20].filter(x=>x<=max),fmt=v=>Math.abs(v)<1e-8?"0":Number(v.toFixed(2)).toString();
 return `<svg viewBox="0 0 440 238" role="img" aria-label="外力Fに対する左右の必要摩擦力（実線）と最大静止摩擦力（破線）。緑の範囲が静止可能。">${shade}<g fill="none" stroke="#526474" stroke-width="1.4"><path d="M54 169V30m-4 7 4-7 4 7M54 169H368m-7-4 7 4-7 4"/><path d="M${X(0)} 39V169" stroke-dasharray="3 4"/>${yt.filter(x=>x>0).map(v=>`<path d="M54 ${Y(v)}H342" stroke="#b3bec8" stroke-dasharray="3 4"/>`).join("")}</g>${plot("HL","#286c98",false)}${plot("HR","#9c5e22",false)}${plot("CL","#286c98",true)}${plot("CR","#9c5e22",true)}${z.L<=z.R?`<path d="M${X(z.R)} 39V169" stroke="#3c8053" stroke-dasharray="3 3"/>`:""}${F===null?"":`<rect data-wedge-marker="true" x="${X(F)-1}" y="39" width="2" height="130" fill="#8b3867"/>`}<g font-size="13" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round"><text x="8" y="20">力 (N)</text>${yt.map(v=>`<text x="46" y="${Y(v)+4}" text-anchor="end">${v}</text>`).join("")}${ticks.map(v=>`<text x="${X(v)}" y="187" text-anchor="middle">${fmt(v)}</text>`).join("")}<text x="425" y="187" text-anchor="end">F (N)</text><text x="55" y="209" fill="#286c98">左（青）</text><text x="147" y="209" fill="#9c5e22">右（茶）</text><text x="250" y="209">実線：必要</text><text x="55" y="227">破線：最大</text><text x="190" y="227" fill="#3c8053">緑：静止可能</text>${z.L<=z.R?`<text x="${X(z.R)}" y="33" text-anchor="middle" fill="#3c8053">${fmt(z.R)}</text>`:""}</g></svg>`;
}

function output(s){
 const f=x=>(Math.abs(x)<1e-9?0:x).toFixed(2);
 return `F = ${f(s.F)} N / 左：H = ${f(s.HL)} N、V = ${f(s.VL)} N、上限 ${f(s.CL)} N / 右：H = ${f(s.HR)} N、V = ${f(s.VR)} N、上限 ${f(s.CR)} N / ${!s.contact?"接触条件外":s.ok?"静止可能"+(Math.abs(s.F-s.L)<1e-8||Math.abs(s.F-s.R)<1e-8?"（限界）":""):"静止不可："+(!s.leftOK?"左の摩擦不足":"")+(!s.leftOK&&!s.rightOK?"・":"")+(!s.rightOK?"右の摩擦不足":"")}`;
}

function esc(t){return String(t).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;")}

function animation(a){
 const p=a.params,s=state(p,0);
 return `<section class="animation" data-animation-kind="wedge-support" data-animation="${esc(JSON.stringify(p))}" aria-label="水平力と静止限界の比較"><h4>外力を変えて支持条件を比較する</h4><p>${esc(a.learningGoal)}</p><figure><div data-wedge-force>${fbd(p,s)}</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>初期値</button><label class="slider-label">外力 F (N) <input data-time type="range" min="${-Math.round(s.B*100)/100}" max="${Math.round(s.B*100)/100}" step="0.5" value="0"></label></div><output data-state aria-live="off">${esc(output(s))}</output><figure><div data-wedge-graph>${graph(p,0)}</div><figcaption>${esc(a.caption)}</figcaption></figure></section>`;
}
export {state as wedgeState,setup as wedgeSetup,fbd as cylinderFbd,wedgeFbd,graph as wedgeGraph,output as wedgeOutput,animation as wedgeAnimation};
