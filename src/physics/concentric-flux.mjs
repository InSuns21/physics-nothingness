// Fixed concentric flux loops; radius scan is a comparison, not physical time.
function ringGraphic(x=null){
 const cx=110,cy=110,k=32, rr=x===null?1.5*k:Math.sqrt(x)*k;
 return `<svg viewBox="0 0 410 220" role="img" aria-label="同心の円盤領域I、環状領域II、外側III。検出輪は中心Oを共有する。${x===0?"半径ゼロは形式的な極限。":""}"><g stroke="#526474" stroke-width="1.5"><circle cx="${cx}" cy="${cy}" r="${2*k}" fill="#f8e9cd"/><circle cx="${cx}" cy="${cy}" r="${k}" fill="#deebf4"/></g>${rr>0?`<circle cx="${cx}" cy="${cy}" r="${rr.toFixed(3)}" fill="none" stroke="#8b3867" stroke-width="2.6" stroke-dasharray="6 3" data-flux-ring="true"/>`:""}<g fill="none" stroke="#526474" stroke-width="1.2"><path d="M110 110H174M142 105V115M174 105V115"/><path d="M110 110L${(110-rr/Math.sqrt(2)).toFixed(3)} ${(110+rr/Math.sqrt(2)).toFixed(3)}" stroke="#8b3867" stroke-dasharray="3 3"/></g><circle cx="110" cy="110" r="3" fill="#263746"/><g font-size="14" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round"><text x="99" y="102">O</text><text x="140" y="100">a</text><text x="171" y="100">2a</text>${rr>0?`<text x="${(110-rr/Math.sqrt(2)-9).toFixed(3)}" y="${(110+rr/Math.sqrt(2)+15).toFixed(3)}" fill="#8b3867">r</text>`:""}<text x="222" y="24">上から見た図</text><rect x="226" y="45" width="18" height="14" fill="#deebf4" stroke="#526474" stroke-width="1"/><text x="253" y="57">I：円盤（α）</text><rect x="226" y="76" width="18" height="14" fill="#f8e9cd" stroke="#526474" stroke-width="1"/><text x="253" y="88">II：環状（β）</text><rect x="226" y="107" width="18" height="14" fill="white" stroke="#526474" stroke-width="1"/><text x="253" y="119">III：外側（0）</text><path d="M226 145H244" stroke="#8b3867" stroke-width="2.6" stroke-dasharray="6 3"/><text x="253" y="150">検出輪（半径r）</text><text x="222" y="181">⊙ 面の手前が正</text><text x="222" y="202">反時計回りが正</text></g></svg>`;
}

function state(p,x){
 if(!Number.isFinite(p.a)||p.a<=0||!Number.isFinite(p.eInner)||!Number.isFinite(p.eOuter)||!Number.isFinite(p.duration)||p.duration<=0)throw new RangeError("invalid flux parameters");
 if(!Number.isFinite(x)||x<0)throw new RangeError("invalid area ratio");
 const A=Math.PI*p.a*p.a, alpha=-p.eInner/A,beta=(p.eInner-p.eOuter)/(3*A);
 const A1=A*Math.min(x,1),A2=A*Math.max(0,Math.min(x,4)-1);
 const e1=-alpha*A1,e2=-beta*A2;
 return {x,r:p.a*Math.sqrt(x),alpha,beta,A1,A2,e1,e2,e:e1+e2};
}

function graphGraphic(p,x=null){
 const left=52, right=360, zero=92, dx=(right-left)/9;
 const scale=62/Math.max(Math.abs(p.eInner),Math.abs(p.eOuter),0.001);
 const X=v=>left+dx*v,Y=v=>zero-scale*v;
 const ticks=[0,1,3,4,9];
 const ePoints=[0,1,4,9].map(v=>`${X(v).toFixed(3)},${Y(state(p,v).e).toFixed(3)}`).join(" ");
 const labels=ticks.map(v=>`<text x="${X(v).toFixed(3)}" y="186" text-anchor="middle">${v}</text>`).join("");
 const guides=ticks.slice(1).map(v=>`<path d="M${X(v).toFixed(3)} 92V169" stroke="#aab8c4" stroke-dasharray="3 4"/>`).join("");
 const yvals=[p.eInner,p.eOuter].filter((v,i,a)=>v!==0&&a.indexOf(v)===i);
 const ylabels=yvals.map(v=>`<text x="44" y="${(Y(v)+4).toFixed(3)}" text-anchor="end">${Math.round(v*1000*100)/100}</text>`).join("");
 const yguides=yvals.map(v=>`<path d="M52 ${Y(v).toFixed(3)}H360" stroke="#aab8c4" stroke-dasharray="3 4"/>`).join("");
 return `<svg viewBox="0 0 410 218" role="img" aria-label="横軸rの二乗をaの二乗で割った値、縦軸誘導起電力mV。領域の境界で傾きが変わる折れ線。"><g fill="none" stroke="#526474" stroke-width="1.4"><path d="M52 169V18m-4 7 4-7 4 7M52 92H390m-7-4 7 4-7 4"/>${guides}${yguides}</g><polyline points="${ePoints}" fill="none" stroke="#236b99" stroke-width="2.8"/><g fill="#236b99">${[0,1,4,9].map(v=>`<circle cx="${X(v).toFixed(3)}" cy="${Y(state(p,v).e).toFixed(3)}" r="3.2"/>`).join("")}</g>${x===null?"":`<circle data-flux-point="true" cx="${X(x).toFixed(3)}" cy="${Y(state(p,x).e).toFixed(3)}" r="5.5" fill="#8b3867" stroke="white" stroke-width="1.6"/>`}<g font-size="13" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round"><text x="7" y="15">e (mV)</text><text x="44" y="96" text-anchor="end">0</text>${ylabels}${labels}<text x="390" y="208" text-anchor="end">x = r²/a²</text></g></svg>`;
}

function signed(n){return (Math.abs(n)<1e-9?0:n)>0?"+"+n.toFixed(2):(Math.abs(n)<1e-9?0:n).toFixed(2)}

function output(s){return "x = "+s.x.toFixed(2)+" / r = "+(100*s.r).toFixed(2)+" cm / I領域: "+signed(1000*s.e1)+" mV / II領域: "+signed(1000*s.e2)+" mV / 合計: "+signed(1000*s.e)+" mV"}

function escape(t){return String(t).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;")}

function animation(a){const p=a.params,s=state(p,0);return `<section class="animation" data-animation-kind="concentric-flux" data-animation="${escape(JSON.stringify(p))}" aria-label="検出輪の半径を変えた測定の比較"><h4>半径の異なる輪で測定する</h4><p>${escape(a.learningGoal)}</p><figure><div data-flux-ring-view>${ringGraphic(0)}</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>初期値</button><label class="slider-label">面積比 x（0〜9）<input type="range" data-time min="0" max="9" step="0.05" value="0" aria-valuetext="0"></label></div><output data-state aria-live="off">${escape(output(s))}</output><figure><div data-flux-graph>${graphGraphic(p,0)}</div><figcaption>${escape(a.caption)}</figcaption></figure></section>`}
export {ringGraphic as fluxRingGraphic,state as fluxMeasurementState,graphGraphic as fluxGraphGraphic,output as fluxOutput,animation as fluxMeasurementAnimation};
