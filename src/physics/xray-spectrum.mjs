// Idealized spectral support, not a prediction of intensity or source operation.
export function xrayParams(p){
  const {slope,offset,peakA,peakB,minV,maxV,duration}=p;
  if(![slope,offset,peakA,peakB,minV,maxV,duration].every(Number.isFinite)||
    slope<=0||offset<0||minV<=0||maxV<=minV||duration<=0||
    peakA<=0||peakB<=0||Math.max(peakA,peakB)>=slope*minV)throw Error('invalid X-ray model parameters');
  return {...p};
}
export function xrayState(p,delta,metal='A'){
  if(!Number.isFinite(delta)||delta<0||delta>p.maxV-p.minV||!['A','B'].includes(metal))throw Error('invalid X-ray state');
  const voltage=p.minV+delta,peak=metal==='A'?p.peakA:p.peakB;
  return {voltage,metal,end:p.offset+p.slope*voltage,peak:p.offset+peak,lambda:1/(p.slope*voltage),energy:peak/p.slope};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function xrayGraphic(p,s){
  const X=w=>48+310*w/(p.offset+p.slope*p.maxV+1);
  const GX=v=>48+310*(v-p.minV)/(p.maxV-p.minV);
  const GY=w=>290-90*(w-p.offset-p.slope*p.minV)/(p.slope*(p.maxV-p.minV));
  const end=X(s.end),peak=X(s.peak);
  return '<svg viewBox="0 0 400 340" role="img" aria-label="連続成分の存在し得る帯、特性線および短波長端の校正直線。強度の図ではない。">'+
    '<text x="48" y="20">逆波長の表示値 (nm⁻¹)</text>'+
    '<rect x="'+X(p.offset)+'" y="56" width="'+(end-X(p.offset))+'" height="30" fill="#c9e5f3" stroke="#195f99"/>'+
    '<path d="M48 100H368" stroke="#435462" fill="none"/>'+
    '<path data-xray-end="" d="M'+end+' 42V100" stroke="#195f99" stroke-width="2.5"/>'+
    '<path data-xray-peak="" d="M'+peak+' 45V100" stroke="#9b4d19" stroke-width="3"/>'+
    '<g text-anchor="middle">'+[0,5,10,15,20].map(w=>'<path d="M'+X(w)+' 100v5" stroke="#435462"/><text x="'+X(w)+'" y="120">'+w+'</text>').join('')+'</g>'+
    '<path d="M48 139h18" stroke="#195f99" stroke-width="3"/><text x="72" y="144">短波長端</text><path d="M210 139h18" stroke="#9b4d19" stroke-width="3"/><text x="234" y="144">特性線</text>'+
    '<text x="48" y="168">帯：存在し得る範囲（強度ではない）</text>'+
    '<text x="48" y="190">短波長端 (nm⁻¹)</text><path d="M48 196V290H365" stroke="#435462" stroke-width="2" fill="none"/>'+
    '<path d="M48 290L358 200" stroke="#195f99" stroke-width="2" fill="none"/>'+
    '<circle data-xray-point="" cx="'+GX(s.voltage)+'" cy="'+GY(s.end)+'" r="5" fill="#195f99" stroke="white"/>'+
    '<g text-anchor="end"><text x="42" y="295">'+(p.offset+p.slope*p.minV).toFixed(1)+'</text><text x="42" y="205">'+(p.offset+p.slope*p.maxV).toFixed(1)+'</text></g>'+
    '<g text-anchor="middle"><text x="48" y="310">'+p.minV+'</text><text x="203" y="310">'+(p.minV+p.maxV)/2+'</text><text x="358" y="310">'+p.maxV+'</text></g><text x="360" y="333" text-anchor="end">V (kV)</text></svg>';
}
export function xrayOutput(s){return 'V = '+s.voltage.toFixed(2)+' kV、金属 '+s.metal+'、短波長端 '+s.end.toFixed(2)+' nm⁻¹、特性線 '+s.peak.toFixed(2)+' nm⁻¹、波長端 '+s.lambda.toFixed(4)+' nm、線のエネルギー '+s.energy.toFixed(2)+' keV';}
export function xrayAnimation(a){
  const p=xrayParams(a.params),s=xrayState(p,0);
  return '<div class="animation" data-animation-kind="xray-spectrum" data-animation="'+esc(JSON.stringify(p))+'"><p>'+esc(a.learningGoal)+'</p><div data-xray-graphic>'+xrayGraphic(p,s)+'</div><div class="controls"><label>金属 <select data-xray-metal><option>A</option><option>B</option></select></label><label class="slider-label">電圧の増分 (kV) <input data-time type="range" min="0" max="'+(p.maxV-p.minV)+'" step="0.05" value="0"></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>リセット</button></div><output data-state aria-live="off">'+esc(xrayOutput(s))+'</output><p class="caption">'+esc(a.caption)+'</p></div>';
}
