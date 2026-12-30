const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function katankotonParams(p){
 if(![p.m,p.M,p.L,p.R,p.g,p.sinAlpha,p.h,p.checkpointLoss,p.pads?.A,p.pads?.B].every(Number.isFinite)||[p.m,p.M,p.L,p.R,p.g,p.h].some(x=>x<=0)||p.sinAlpha<=0||p.sinAlpha>=1||p.checkpointLoss<0)throw Error('katankoton parameters');
 const K0=p.M*p.g*p.L*p.sinAlpha;
 if(Object.values(p.pads).some(x=>x<0||x>K0))throw Error('pad energy');
 return {...p,K0,threshold:(p.m+p.M)*p.g*p.h+p.checkpointLoss,advance:p.L+Math.PI*p.R,G:(p.m+p.M)*p.g*(p.L+Math.PI*p.R)*p.sinAlpha};
}
export function cycleEnergy(p,n,D){
 if(!Number.isInteger(n)||n<0||!Number.isFinite(D)||D<0)throw Error('cycle parameters');
 const q=katankotonParams(p),K=q.K0+n*(q.G-D);
 return {n,K,possible:K>=0};
}
export function katankotonState(p,pad,stage){
 const q=katankotonParams(p);
 if(!['A','B'].includes(pad)||!Number.isInteger(stage)||stage<0||stage>4)throw Error('state');
 const plus=q.pads[pad],can=plus>=q.threshold;
 const phi=[0,0,0,.72,Math.PI][stage],ball=[1,0,0,0,1][stage],K=[0,q.K0,plus,plus-q.threshold,null][stage];
 return {...q,pad,stage,plus,can,phi,ball,K,loss:q.K0-plus,ghost:stage>=3&&!can,leadAdvance:q.R*phi};
}
const mJ=x=>(1000*x).toFixed(2);
export function katankotonOutput(s){
 const labels=['内部移動開始','下側端への衝突直前','衝突直後','姿勢C（条件付き）','次の衝突直前（条件付き）'];
 const status=s.stage>=3?(s.can?'エネルギー必要条件を満たす（到達は未保証）':'エネルギー不足：姿勢Cに到達不可'):'';
 const en=s.stage===4?'供給 G = '+mJ(s.G)+' mJ':s.ghost?'不足 '+mJ(s.threshold-s.plus)+' mJ':'K = '+mJ(s.K)+' mJ';
 return labels[s.stage]+' / '+en+(status?' / '+status:'')+' / 衝突散逸 '+mJ(s.loss)+' mJ';
}
export function katankotonGraphic(s){
 const scale=26/s.R,R=s.R*scale,L=s.L*scale,lead=110+s.leadAdvance*scale,phi=s.phi*180/Math.PI,theta=Math.asin(s.sinAlpha)*180/Math.PI,bx=lead-s.ball*L;
 const shade=s.ghost?' opacity="0.35"':'';
 return '<svg viewBox="0 0 360 210" role="img" aria-label="移動おもりを内蔵する筒の模式姿勢。斜面への接触と両端の入替。"><g transform="translate(12 115) rotate('+theta+')"><path d="M0 0H340" stroke="#334155" stroke-width="2"/><g transform="rotate('+phi+' '+lead+' '+(-R)+')"'+shade+'><rect data-katankoton-shell x="'+(lead-L-R)+'" y="'+(-2*R)+'" width="'+(L+2*R)+'" height="'+(2*R)+'" rx="'+R+'" fill="#e5edf3" stroke="#334155" stroke-width="1.5"/><path d="M'+(lead-L)+' '+(-R)+'H'+lead+'" stroke="#64748b" stroke-width="3"/><path d="M'+(lead-L)+' '+(-R-7)+'v14M'+lead+' '+(-R-7)+'v14" stroke="#b45309" stroke-width="3"/><circle data-katankoton-ball cx="'+bx+'" cy="'+(-R)+'" r="6.5" fill="#e3ab60" stroke="#8f5f24"/><circle cx="'+lead+'" cy="'+(-R)+'" r="2" fill="#334155"/><circle cx="'+(lead-L)+'" cy="'+(-R)+'" r="2" fill="#334155"/></g><circle data-katankoton-contact cx="'+lead+'" cy="0" r="3" fill="#24678b"'+shade+'/>'+(s.stage===4?'<circle cx="'+(lead+L)+'" cy="0" r="3" fill="#24678b"'+shade+'/>':'')+'</g><g font-size="12" fill="#1e293b"><text x="12" y="18">'+(s.ghost?'薄色：到達できない比較姿勢':s.stage>=3?'条件付きの姿勢（実際の到達は未保証）':'模式姿勢')+'</text><circle cx="15" cy="194" r="5" fill="#e3ab60"/><text x="25" y="198">おもり</text><circle cx="102" cy="194" r="3" fill="#24678b"/><text x="112" y="198">支持位置</text><path d="M208 188v12" stroke="#b45309" stroke-width="3"/><text x="218" y="198">端のクッション</text></g></svg>';
}
export function katankotonGraph(s){
 const X=x=>46+275*x/s.K0,labels=[['衝突前',s.K0,'#24678b'],['衝突後',s.plus,'#24678b'],['Cの必要量',s.threshold,'#b45309']];
 return '<svg viewBox="0 0 360 160" role="img" aria-label="衝突前後の運動エネルギーと姿勢Cに必要なエネルギーを比較する棒グラフ"><path d="M46 21V128H328" fill="none" stroke="#334155"/><g font-size="12" fill="#1e293b">'+labels.map(([label,v,c],i)=>{const y=35+33*i;return '<text x="9" y="'+(y-4)+'">'+label+'</text><rect x="46" y="'+y+'" width="'+(X(v)-46)+'" height="12" fill="'+c+'"/><text x="'+Math.min(X(v)+5,324)+'" y="'+(y+11)+'" text-anchor="'+(X(v)>290?'end':'start')+'" style="paint-order:stroke;stroke:white;stroke-width:3px">'+mJ(v)+'</text>';}).join('')+'<text x="46" y="144" text-anchor="middle">0</text><text x="330" y="144" text-anchor="end">エネルギー (mJ)</text></g></svg>';
}
export function katankotonAnimation(a){
 const p=katankotonParams(a.params),s=katankotonState(p,'B',0);
 return '<section class="animation" data-animation-kind="katankoton" data-animation="'+esc(JSON.stringify(a.params))+'"><p>'+esc(a.learningGoal)+'</p><figure data-katankoton-graphic>'+katankotonGraphic(s)+'</figure><div class="controls"><label>クッション <select data-katankoton-pad><option value="A">A</option><option value="B" selected>B</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">模式状態<input data-time type="range" min="0" max="4" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(katankotonOutput(s))+'</output><figure data-katankoton-graph>'+katankotonGraph(s)+'</figure><p class="caption">'+esc(a.caption)+'</p></section>';
}
