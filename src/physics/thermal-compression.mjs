// Volume in L, pressure in kPa, A and work in J (1 kPa L = 1 J).
export function thermalParams(p){
  const {start,end,b,A}=p;
  if(![start,end,b,A].every(Number.isFinite)||!(start>end&&end>b&&b>=0&&A>0))throw new RangeError('invalid compression parameters');
  return {start,end,b,A};
}
export function thermalState(params,progress){
  const p=thermalParams(params);
  if(!Number.isFinite(progress)||progress<0||progress>1)throw new RangeError('progress outside [0,1]');
  const V=p.start+(p.end-p.start)*progress;
  const pressure=p.A/(V-p.b);
  const idealA=p.A*p.start/(p.start-p.b);
  return {V,pressure,idealPressure:idealA/V,work:p.A*Math.log((p.start-p.b)/(V-p.b)),idealWork:idealA*Math.log(p.start/V)};
}
export function thermalGeometry(params,progress){
  const p=thermalParams(params),s=thermalState(p,progress),left=38,pistonX=left+210*s.V/p.start;
  const gx=v=>75+265*(v-p.end)/(p.start-p.end);
  const maxP=thermalState(p,1).pressure*1.125,gy=pressure=>350-155*pressure/maxP;
  const coord=(v,ideal=false)=>[gx(v),gy(ideal?p.A*p.start/(p.start-p.b)/v:p.A/(v-p.b))];
  const path=(lo,hi,ideal=false)=>Array.from({length:81},(_,i)=>{const [x,y]=coord(lo+(hi-lo)*i/80,ideal);return (i?'L':'M')+x.toFixed(3)+' '+y.toFixed(3);}).join(' ');
  const [x,y]=coord(s.V);
  return {left,pistonX,gasWidth:pistonX-left,rodStart:pistonX+12,x,y,curve:path(p.end,p.start),idealCurve:path(p.end,p.start,true),area:path(s.V,p.start)+' L'+gx(p.start)+' 350 L'+x+' 350 Z',maxP,gx,gy};
}
export function thermalSvg(params){
  const p=thermalParams(params),g=thermalGeometry(p,0);
  const ticks=[0,1,2,4].map(i=>{const value=g.maxP/4.5*i;return '<path d="M70 '+g.gy(value)+'H75" class="line thin"/><text x="63" y="'+(g.gy(value)+5)+'" text-anchor="end">'+value.toFixed(0)+'</text>';}).join('');
  const volumes=Array.from({length:4},(_,i)=>p.end+(p.start-p.end)*i/3).map(v=>'<path d="M'+g.gx(v)+' 350v5" class="line thin"/><text x="'+g.gx(v)+'" y="371" text-anchor="middle">'+Number(v.toFixed(2))+'</text>').join('');
  return '<svg viewBox="0 0 400 384" role="img" aria-label="水平シリンダーの圧縮状態と圧力体積グラフ。実効体積モデルと理想気体の曲線、仕事の面積。"><rect x="30" y="32" width="282" height="88" rx="5" fill="#edf4f8" stroke="#8099a9"/><rect data-thermal-gas x="38" y="46" width="'+g.gasWidth+'" height="60" fill="#dceaf3"/><path d="M308 46H38V106H308" class="line"/><rect data-thermal-piston x="'+g.pistonX+'" y="46" width="12" height="60" fill="#cad2d8" stroke="#293941" stroke-width="2"/><path data-thermal-rod d="M'+g.rodStart+' 76H350" class="line"/><rect x="350" y="57" width="26" height="38" class="cart"/><path d="M362 95V134M50 106V134M290 106V134M20 134H386" class="line"/><text x="89" y="81" text-anchor="middle">気体</text><text x="36" y="21">熱浴（一定温度）</text><path data-thermal-leader d="M'+(g.pistonX+6)+' 45V30H278" class="line thin"/><text x="284" y="32">ピストン</text><path d="M75 195V350H350" class="line thin"/><text x="12" y="179">p (kPa)</text><path d="M150 180H171" class="curve"/><text x="177" y="185">モデル</text><path d="M265 180H285" class="gate"/><text x="291" y="185">理想気体</text>'+ticks+volumes+'<text x="390" y="371" text-anchor="end">V (L)</text><path data-thermal-area d="'+g.area+'" fill="#dceaf3"/><path d="'+g.curve+'" class="curve"/><path d="'+g.idealCurve+'" class="gate"/><circle data-thermal-point cx="'+g.x+'" cy="'+g.y+'" r="5" class="point"/></svg>';
}
export function thermalOutput(params,progress){
  const s=thermalState(params,progress);
  return 'V = '+s.V.toFixed(2)+' L / p = '+s.pressure.toFixed(1)+' kPa / 圧縮仕事 = '+s.work.toFixed(1)+' J / 理想気体 = '+s.idealWork.toFixed(1)+' J';
}
