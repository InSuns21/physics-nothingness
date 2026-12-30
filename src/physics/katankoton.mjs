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
// Prescribed contact path, not an integration of the coupled dynamics.
// During rocking, the ball stays at the original downhill end.
export function katankotonHeight(p,phi){
 const alpha=Math.asin(p.sinAlpha);
 return p.m/(p.m+p.M)*p.L/2*(Math.sin(alpha+phi)-p.sinAlpha)-p.R*phi*p.sinAlpha;
}
function firstRoot(fn,hi){
 let lo=0;
 if(fn(lo)>=0)return lo;
 for(let i=0;i<52;i++){const mid=(lo+hi)/2;if(fn(mid)>=0)hi=mid;else lo=mid;}
 return (lo+hi)/2;
}
export function katankotonPath(p,pad){
 const q=katankotonParams(p);
 if(!['A','B'].includes(pad))throw Error('pad');
 const alpha=Math.asin(q.sinAlpha),arm=q.m/(q.m+q.M)*q.L/2;
 const peak=Math.acos(Math.min(1,q.R*q.sinAlpha/arm))-alpha;
 if(peak<=0||katankotonHeight(q,peak)+1e-12<q.h)throw Error('checkpoint height not on rocking path');
 const checkpoint=firstRoot(phi=>katankotonHeight(q,phi)-q.h,peak);
 // Prescribe linear loss up to C and no extra loss between C and the crest.
 const cost=phi=>(q.m+q.M)*q.g*katankotonHeight(q,phi)+q.checkpointLoss*Math.min(1,phi/checkpoint);
 const plus=q.pads[pad],can=plus>=q.threshold,rolls=plus>cost(peak);
 const turn=rolls?Math.PI:firstRoot(phi=>cost(phi)-plus,peak);
 return {q,plus,can,rolls,checkpoint,peak,turn,cost};
}
const smooth=u=>u*u*(3-2*u);
export function katankotonState(p,pad,stage){
 if(!Number.isFinite(stage)||stage<0||stage>4)throw Error('state');
 const {q,plus,can,rolls,checkpoint,turn,cost}=katankotonPath(p,pad);
 let phi=0,ball=0,K=null,label,phase;
 if(stage<1){
  ball=1-stage*stage;K=q.K0*(1-ball);phase='slide';
  label=stage===0?'内部移動開始':'おもりが下側端へ移動';
 }else if(stage<2){
  K=q.K0;phase='impact';label='下側端への衝突直前';
 }else if(stage===2){
  K=plus;phase='after-impact';label='衝突直後';
 }else if(stage<=3){
  const u=stage-2;
  phi=rolls?checkpoint*u:turn*(1-(1-u)**2);
  K=Math.max(0,plus-cost(phi));
  phase=rolls?'rocking':stage===3?'turning':'rocking';
  label=stage===3?(rolls?'姿勢C（条件付き）':'折り返し：半回転できない'):'筒が傾く';
 }else if(rolls){
  const half=3.72;
  if(stage<half){phi=checkpoint+(Math.PI-checkpoint)*(stage-3)/(half-3);phase='rolling';label='半回転中';}
  else{phi=Math.PI;ball=((stage-half)/(4-half))**2;phase=stage===4?'next-impact':'swap';label=stage===4?'次の衝突直前（条件付き）':'反対側の端へおもりが移動';}
 }else{
  phi=turn*(1-smooth(Math.min(1,(stage-3)/0.78)));
  phase=stage>=3.78?'stopped':'returning';label=phase==='stopped'?'半回転せず停止':'元の姿勢へ戻る';
  if(phase==='stopped')K=0;
 }
 return {...q,pad,stage,plus,can,rolls,phi,ball,K,label,phase,loss:q.K0-plus,leadAdvance:q.R*phi};
}
const mJ=x=>(1000*x).toFixed(2);
export function katankotonOutput(s){
 const status=s.stage>=2?(!s.can?'姿勢Cに到達不可':s.rolls?'半回転する模式例（到達は未保証）':'模式例では障壁を越えない'):'';
 const en=s.phase==='next-impact'?'供給 G = '+mJ(s.G)+' mJ':s.K===null?'':'K = '+mJ(s.K)+' mJ';
 return [s.label,en,status,s.stage>=2?'衝突散逸 '+mJ(s.loss)+' mJ':''].filter(Boolean).join(' / ');
}
export function katankotonGraphic(s){
 const scale=26/s.R,R=s.R*scale,L=s.L*scale,lead=110+s.leadAdvance*scale,phi=s.phi*180/Math.PI,theta=Math.asin(s.sinAlpha)*180/Math.PI,bx=lead-s.ball*L;
 const flat=s.phi===0||s.phi===Math.PI,second=lead+(s.phi===0?-L:L);
 const title=s.rolls?'半回転する場合（模式例）':'半回転できない場合（模式例）';
 return '<svg viewBox="0 0 360 210" role="img" data-katankoton-phase="'+s.phase+'" data-katankoton-angle="'+s.phi+'" aria-label="移動おもりを内蔵する筒。斜面への接触と両端の入替。"><g transform="translate(12 115) rotate('+theta+')"><path d="M0 0H340" stroke="#334155" stroke-width="2"/><g transform="rotate('+phi+' '+lead+' '+(-R)+')"><rect data-katankoton-shell x="'+(lead-L-R)+'" y="'+(-2*R)+'" width="'+(L+2*R)+'" height="'+(2*R)+'" rx="'+R+'" fill="#e5edf3" stroke="#334155" stroke-width="1.5"/><path d="M'+(lead-L)+' '+(-R)+'H'+lead+'" stroke="#64748b" stroke-width="3"/><path d="M'+(lead-L)+' '+(-R-7)+'v14M'+lead+' '+(-R-7)+'v14" stroke="#b45309" stroke-width="3"/><circle data-katankoton-ball cx="'+bx+'" cy="'+(-R)+'" r="6.5" fill="#e3ab60" stroke="#8f5f24"/><circle cx="'+lead+'" cy="'+(-R)+'" r="2" fill="#334155"/><circle cx="'+(lead-L)+'" cy="'+(-R)+'" r="2" fill="white" stroke="#334155"/></g><circle data-katankoton-contact cx="'+lead+'" cy="0" r="3" fill="#24678b"/>'+(flat?'<circle data-katankoton-contact cx="'+second+'" cy="0" r="3" fill="#24678b"/>':'')+'</g><g font-size="12" fill="#1e293b"><text x="12" y="18">'+title+'</text><circle cx="15" cy="194" r="5" fill="#e3ab60"/><text x="25" y="198">おもり</text><circle cx="102" cy="194" r="3" fill="#24678b"/><text x="112" y="198">支持位置</text><path d="M208 188v12" stroke="#b45309" stroke-width="3"/><text x="218" y="198">端のクッション</text></g></svg>';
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
 return '<section class="animation" data-animation-kind="katankoton" data-animation="'+esc(JSON.stringify(a.params))+'"><p>'+esc(a.learningGoal)+'</p><figure data-katankoton-graphic>'+katankotonGraphic(s)+'</figure><div class="controls"><label>クッション <select data-katankoton-pad><option value="A">A（半回転不可）</option><option value="B" selected>B（半回転する例）</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">模式進行<input data-time type="range" min="0" max="4" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(katankotonOutput(s))+'</output><figure data-katankoton-graph>'+katankotonGraph(s)+'</figure><p class="caption">'+esc(a.caption)+'</p></section>';
}
