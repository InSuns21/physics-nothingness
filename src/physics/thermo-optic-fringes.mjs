export function thermoOpticParams(p){
  if(!['d0','n0','lambda','maxTemp','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.n0<=1||!Number.isFinite(p.alpha)||p.alpha<0||!Number.isFinite(p.beta)||p.beta<0||p.alpha+p.beta<=0)throw new RangeError('thermo-optic parameters');
  return {...p};
}
export function thermoOpticState(p,theta){
  if(!Number.isFinite(theta)||theta<0||theta>p.maxTemp)throw new RangeError('temperature range');
  const d=p.d0*(1+p.alpha*theta),n=p.n0+p.beta*theta;
  const expansion=p.d0*(p.n0-1)*p.alpha*theta,index=p.d0*p.beta*theta,cross=p.d0*p.alpha*p.beta*theta*theta;
  const delta=expansion+index+cross,N=delta/p.lambda;
  return {theta,d,n,expansion,index,cross,delta,N,brightness:Math.cos(Math.PI*N)**2};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function thermoOpticOutput(s){
  return '温度差 = '+s.theta.toFixed(2)+' K / 縞の移動量 = '+s.N.toFixed(4)+' / 光路差の変化 = '+(s.delta*1e6).toFixed(3)+' μm / 屈折率 = '+s.n.toFixed(6)+' / 厚さ = '+(s.d*1000).toFixed(6)+' mm / 二次項 = '+(s.cross*1e9).toFixed(3)+' nm';
}
export function thermoOpticGraphic(p,s){
  const left=36,right=324,center=180,period=48;
  const strip=Array.from({length:right-left},(_,i)=>{
    const x=left+i,I=Math.cos(Math.PI*((x+.5-center)/period+s.N))**2,v=Math.round(35+220*I);
    return '<rect x="'+x+'" y="30" width="1.05" height="36" fill="rgb('+v+','+v+','+v+')"/>';
  }).join('');
  const limit=thermoOpticState(p,p.maxTemp).delta,scale=220/limit;
  const bar=(y,label,val,color)=>'<text x="16" y="'+(y-5)+'">'+label+'</text><rect x="110" y="'+(y-17)+'" width="'+(scale*val).toFixed(4)+'" height="14" fill="'+color+'"/><text x="110" y="'+(y+12)+'" class="svg-math-upright">'+(val*1e6).toFixed(4)+' μm</text>';
  return '<svg viewBox="0 0 360 252" role="img" aria-label="スクリーン上の明暗と光路差の二つの寄与"><g font-size="13" fill="#263746"><text x="16" y="17">スクリーンの縞（等振幅）</text>'+strip+'<rect x="36" y="30" width="288" height="36" fill="none" stroke="#344658"/><path d="M180 68V78" stroke="#a64b21" stroke-width="2"/><text x="180" y="92" text-anchor="middle" class="svg-math-label">P</text><text x="16" y="112">光路差の変化（共通尺度）</text>'+bar(143,'屈折率',s.index,'#236b99')+bar(184,'熱膨張',s.expansion,'#a64b21')+'<text x="16" y="225">二次項</text><text x="110" y="225" class="svg-math-upright">'+(s.cross*1e9).toFixed(3)+' nm</text><text x="16" y="245">二次項は小さいため数値表示</text></g></svg>';
}
export function thermoOpticAnimation(a){
  const p=thermoOpticParams(a.params),s=thermoOpticState(p,0);
  return '<section class="animation" data-animation-kind="thermo-optic-fringes" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="温度による縞の移動"><h4>温度差と縞の移動</h4><figure><div data-thermo-optic-graphic>'+thermoOpticGraphic(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">温度差 (K) <input data-time type="range" min="0" max="'+p.maxTemp+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(thermoOpticOutput(s))+'</output><p>'+esc(a.learningGoal)+'</p></section>';
}
