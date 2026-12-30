const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function membraneParams(p){
 const {V0,S,nA,nB,RT,Vstart,Vend}=p;
 if(![V0,S,nA,nB,RT,Vstart,Vend].every(x=>Number.isFinite(x)&&x>0)||Vstart>=V0||Vend>=V0)throw new RangeError('membrane parameters');
 return {...p};
}
export function membraneState(p,V){
 if(!Number.isFinite(V)||V<=0||V>=p.V0)throw new RangeError('interior volume');
 const nAL=p.nA*V/p.V0,nAR=p.nA-nAL,pA=p.nA*p.RT/p.V0,pB=p.nB*p.RT/V;
 return {V,nAL,nAR,pA,pB,PL:pA+pB,PR:pA,F:p.S*pB,dx:(V-p.Vstart)/p.S};
}
export function equilibriumVolume(p,F){
 if(!Number.isFinite(F)||F<=p.S*p.nB*p.RT/p.V0)throw new RangeError('no interior equilibrium');
 return p.S*p.nB*p.RT/F;
}
export function membraneAt(p,progress){
 if(!Number.isFinite(progress)||progress<0||progress>1)throw new RangeError('progress');
 return membraneState(p,p.Vstart+(p.Vend-p.Vstart)*progress);
}
export function membraneOutput(s){
 const k=x=>(x/1000).toFixed(1),l=x=>(x*1000).toFixed(2);
 return '左室 '+l(s.V)+' L / A 左 '+s.nAL.toFixed(4)+' mol、右 '+s.nAR.toFixed(4)+' mol / 左全圧 '+k(s.PL)+' kPa、右全圧 '+k(s.PR)+' kPa / 差圧 '+k(s.pB)+' kPa / 必要な左向き外力 '+s.F.toFixed(1)+' N / 初期から右へ '+s.dx.toFixed(2)+' m';
}
export function membraneGraphic(p,s){
 const left=24,right=356,top=30,bottom=142,plate=left+(right-left)*s.V/p.V0;
 const blue=Array.from({length:18},(_,i)=>{
  const x=left+10+(right-left-20)*(i+.5)/18,y=48+((i*37)%82);
  return '<circle cx="'+x.toFixed(2)+'" cy="'+y+'" r="3.7" fill="#195f99"/>';
 }).join('');
 const brown=Array.from({length:9},(_,i)=>{
  const x=left+5+(plate-left-10)*(i+.5)/9,y=47+((i*29+13)%82);
  return '<rect x="'+(x-3.5).toFixed(2)+'" y="'+(y-3.5)+'" width="7" height="7" fill="#a4521c"/>';
 }).join('');
 const forceWidth=43+46*Math.min(1,s.F/(p.S*p.nB*p.RT/p.Vstart)),arrowStart=Math.min(right+22,plate+forceWidth);
 return '<svg viewBox="0 0 390 180" role="img" aria-label="選択透過板の位置とA、Bの分布、左向き外力"><rect x="'+left+'" y="'+top+'" width="'+(right-left)+'" height="'+(bottom-top)+'" fill="#edf4f9" stroke="#344658" stroke-width="2"/><rect x="'+left+'" y="'+top+'" width="'+(plate-left).toFixed(2)+'" height="'+(bottom-top)+'" fill="#faeee3"/><path d="M24 30H356V142H24Z" fill="none" stroke="#344658" stroke-width="2"/>'+blue+brown+'<path d="M'+plate.toFixed(2)+' 30V142" stroke="#344658" stroke-width="4" stroke-dasharray="7 5" data-membrane-plate=""/><path d="M'+plate.toFixed(2)+' 87H380" stroke="#64748b" stroke-width="3"/><path d="M356 80V94" stroke="#344658" stroke-width="2"/><path d="M'+arrowStart.toFixed(2)+' 15H'+plate.toFixed(2)+'l8 -4m-8 4 8 4" stroke="#a4521c" stroke-width="2" fill="none"/><g font-size="12" fill="#344658" style="paint-order:stroke;stroke:white;stroke-width:2px"><text x="'+((plate+arrowStart)/2).toFixed(2)+'" y="11" text-anchor="middle">外力</text><text x="'+((left+plate)/2).toFixed(2)+'" y="158" text-anchor="middle">左室 '+(s.V*1000).toFixed(2)+' L</text><text x="'+((plate+right)/2).toFixed(2)+'" y="158" text-anchor="middle">右室 '+((p.V0-s.V)*1000).toFixed(2)+' L</text><circle cx="32" cy="170" r="3.7" fill="#195f99"/><text x="41" y="174">A：透過</text><rect x="128" y="166.5" width="7" height="7" fill="#a4521c"/><text x="141" y="174">B：左室のみ</text></g></svg>';
}
export function membraneAnimation(a){
 const p=membraneParams(a.params),s=membraneAt(p,0);
 return '<section class="animation" data-animation-kind="selective-membrane" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="選択透過板の準静的変化"><h4>選択透過板の位置と圧力</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-membrane-graphic>'+membraneGraphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">変化の進み具合 <input data-time type="range" min="0" max="1" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(membraneOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
