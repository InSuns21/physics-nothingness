// Positive u is the magnitude of the source velocity in either direction.
export function pipeState({c,f0,e,n},u){
  if(![c,f0,e,n,u].every(Number.isFinite)||c<=0||f0<=0||e<0||!Number.isInteger(n)||n<1||u<0||u>=c)throw new RangeError('pipe parameters');
  const row=s=>{
    const wavelength=(c+s*u)/f0,effective=n*wavelength/2,length=effective-e;
    if(length<=0)throw new RangeError('nonpositive physical length');
    return {wavelength,frequency:c/wavelength,effective,length};
  };
  return {approach:row(-1),recede:row(1)};
}
export function pipeOutput(p,u){
  const {approach:a,recede:r}=pipeState(p,u);
  return 'u = '+u.toFixed(1)+' m/s / 近づく：L = '+(a.length*100).toFixed(1)+' cm、f = '+a.frequency.toFixed(1)+' Hz / 遠ざかる：L = '+(r.length*100).toFixed(1)+' cm、f = '+r.frequency.toFixed(1)+' Hz';
}
export function pipeGraphic(p,u){
  const state=pipeState(p,u),scale=310,left=175;
  const row=(r,y,approaching)=>{
    const effectiveLeft=left-p.e*scale/2,effectiveRight=effectiveLeft+r.effective*scale,right=left+r.length*scale,spacing=r.wavelength*scale/3;
    const marks=Array.from({length:20},(_,i)=>left-10-i*spacing).filter(x=>x>65).map(x=>'<path d="M'+x+' '+(y-10)+'v20" stroke="#195f99"/>').join('');
    const curve=Array.from({length:101},(_,i)=>{
      const t=i/100;return (i?'L':'M')+(effectiveLeft+t*(effectiveRight-effectiveLeft))+' '+(y-13*Math.cos(p.n*Math.PI*t));
    }).join(' ');
    return '<text x="10" y="'+(y-29)+'" font-size="13">'+(approaching?'近づく →':'遠ざかる ←')+'</text><rect x="28" y="'+(y-12)+'" width="18" height="24" fill="#dcebf7" stroke="#435462"/><path d="M46 '+(y-7)+'l9-4v22l-9-4" fill="#dcebf7" stroke="#435462"/>'+marks+'<path d="M'+left+' '+(y-19)+'H'+right+'M'+left+' '+(y+19)+'H'+right+'" stroke="#435462" stroke-width="3"/><path d="M'+effectiveLeft+' '+(y-23)+'v46M'+effectiveRight+' '+(y-23)+'v46" stroke="#777" stroke-dasharray="3 3"/><path d="'+curve+'" stroke="#a4521c" stroke-width="2" fill="none"/><path d="M'+left+' '+(y+29)+'H'+right+'" stroke="#435462"/><text x="'+((left+right)/2)+'" y="'+(y+43)+'" font-size="12" text-anchor="middle">'+(100*r.length).toFixed(1)+' cm</text>';
  };
  return '<svg viewBox="0 0 470 200" role="img" aria-label="接近と後退の波面間隔、開管の長さと変位の空間分布"><text x="100" y="14" font-size="12" text-anchor="middle" fill="#195f99">波面（間隔を縮尺表示）</text><text x="320" y="14" font-size="12" text-anchor="middle" fill="#a4521c">定常波の変位分布</text>'+row(state.approach,54,true)+row(state.recede,145,false)+'</svg>';
}
export function pipeAnimation(a){
  const p=a.params,max=Math.floor(p.c/10);
  return '<section class="animation" data-animation-kind="doppler-pipe" data-animation="'+JSON.stringify(p).replaceAll('"','&quot;')+'" aria-label="音源の速さと共鳴管長"><h4>音源の速さと共鳴管長</h4><p>速さの異なる定常状態を比較します。波面間隔は管内の長さに対して3分の1で表示し、茶色の曲線は空気の軸方向変位の空間分布です。</p><figure><div data-pipe-graphic>'+pipeGraphic(p,p.u)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">速さ (m/s) <input data-time type="range" min="0" max="'+max+'" value="'+p.u+'" step="0.1"></label></div><output data-state aria-live="off">'+pipeOutput(p,p.u)+'</output><p>'+a.caption+'</p></section>';
}
