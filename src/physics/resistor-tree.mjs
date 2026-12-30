// Ideal steady DC binary resistor tree, SI units. State index is not physical time.
export function treeParams(p){for(const k of ["V","R","duration"])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);return p}

export function treeResistance(R,N){if(!Number.isFinite(R)||R<=0||!Number.isInteger(N)||N<1)throw new RangeError("depth or resistance");return R*(1-2**(-N))}

export function treeState(p,mode){
 treeParams(p);if(!Number.isInteger(mode)||mode<0||mode>4)throw new RangeError("mode");
 const group=which=>{
   const fault=mode===which?"open":mode===which+2?"short":"normal";
   const lower=fault==="open"?p.R:fault==="short"?0:p.R/2;
   const I=p.V/(p.R+lower),U=I*lower;
   const I1=fault==="open"?0:fault==="short"?I:U/p.R,I2=U/p.R;
   return {fault,lower,I,U,I1,I2,P:p.R*(I**2+I2**2+(fault==="normal"?I1**2:0))};
 };
 const L=group(1),R=group(2),I=L.I+R.I;return {mode,L,R,I,Z:p.V/I,P:L.P+R.P};
}

export function treeLabel(mode){return ["正常","左の末端1本が断線","右の末端1本が断線","左の末端1本が短絡","右の末端1本が短絡"][mode]}

export function treeOutput(s){const a=x=>x.toFixed(3),v=x=>x.toFixed(2);return treeLabel(s.mode)+" / I = "+a(s.I)+" A / Uₗ = "+v(s.L.U)+" V / Uᵣ = "+v(s.R.U)+" V / P = "+v(s.P)+" W"}

export function treeGraphic(s=null){
 const rect=(x,y)=>'<rect x="'+(x-10)+'" y="'+y+'" width="20" height="32" fill="#fff" stroke="#334155" stroke-width="1.8"/>';
 const tx=(x,y,t,more="")=>'<text x="'+x+'" y="'+y+'" '+more+'>'+t+'</text>';
 const path=(d,more="")=>'<path d="'+d+'" '+more+'/>';
 let shapes=path("M28 106V24H302M28 124V228H342M13 106H43M19 124H37")+
  path("M138 24V52M138 84V112H96V150M138 112H180V150M302 24V52M302 84V112H260V150M302 112H342V150")+
  rect(138,52)+rect(302,52), labels=tx(8,96,"+")+tx(8,140,"−")+tx(48,120,"V")+tx(154,72,"R")+tx(318,72,"R")+tx(148,104,s?"L "+s.L.U.toFixed(2)+" V":"L")+tx(312,104,s?"R "+s.R.U.toFixed(2)+" V":"R")+tx(190,17,"電源の正極側",'text-anchor="middle"')+tx(200,248,"共通帰線（0 V）",'text-anchor="middle"');
 const dots=[ [138,24],[302,24],[138,112],[302,112],[96,228],[180,228],[260,228],[342,228] ].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="#334155" stroke="none"/>').join("");
 for(const [xx,group,first] of [[96,s?.L,true],[180,s?.L,false],[260,s?.R,true],[342,s?.R,false]]){
   const fault=first&&group?group.fault:"normal";
   if(fault==="open"){shapes+=path("M"+xx+" 150V159M"+xx+" 177V228",'stroke="#a64b21" stroke-width="2.3"');shapes+='<circle cx="'+xx+'" cy="159" r="2.5" fill="#a64b21"/><circle cx="'+xx+'" cy="177" r="2.5" fill="#a64b21"/>';labels+=tx(xx+14,172,"断線",'fill="#a64b21"');}
   else if(fault==="short"){shapes+=path("M"+xx+" 150V228",'stroke="#a64b21" stroke-width="3"');labels+=tx(xx+14,172,"短絡",'fill="#a64b21"');}
   else{shapes+=rect(xx,150)+path("M"+xx+" 182V228");labels+=tx(xx+14,172,"R");}
   if(s){const current=first?group.I1:group.I2;if(current>0){shapes+=path("M"+xx+" 127v17m-4-6 4 6 4-6",'stroke="#236b99" stroke-width="2" data-tree-current="true"');}
      labels+=tx(xx+11,207,current.toFixed(3)+" A",'fill="#195f99" font-size="11"');}
 }
 if(s){for(const [xx,group] of [[138,s.L],[302,s.R]]){shapes+=path("M"+xx+" 31v16m-4-6 4 6 4-6",'stroke="#236b99" stroke-width="2"');labels+=tx(xx+12,42,group.I.toFixed(3)+" A",'font-size="11" fill="#195f99"');}}
 return '<svg viewBox="0 0 460 260" role="img" aria-label="'+(s?treeLabel(s.mode)+"。左右節点の電圧と枝電流。":"2段の二分岐抵抗網。左節点L、右節点R。6本の抵抗はすべてR。")+'"><g fill="none" stroke="#334155" stroke-width="1.8">'+shapes+dots+'</g><g fill="#263746" font-size="14" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round">'+labels+'</g></svg>';
}

export function treeAnimation(a){const p=treeParams(a.params),s=treeState(p,0),esc=t=>String(t).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;");return '<section class="animation" data-animation-kind="resistor-tree" data-animation="'+esc(JSON.stringify(p))+'" aria-label="分岐抵抗網の定常状態"><h4>抵抗網の状態を切り替える</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-tree-graphic>'+treeGraphic(s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>初期値</button><label class="slider-label">状態（0〜4）<input type="range" data-time min="0" max="4" step="1" value="0" aria-valuetext="正常"></label></div><output data-state aria-live="off">'+esc(treeOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>'}
