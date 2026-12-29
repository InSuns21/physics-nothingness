export function defocusParams(p){
  const {objectDistance,imageDistance,diameter,maxScreen,initialScreen}=p;
  if(![objectDistance,imageDistance,diameter,maxScreen,initialScreen].every(Number.isFinite)||!(objectDistance>0&&imageDistance>0&&diameter>0&&maxScreen>imageDistance&&initialScreen>=0&&initialScreen<=maxScreen))throw new RangeError('defocus params');
  return p;
}
export function defocusState(p,x,fraction=1){
  defocusParams(p);if(!Number.isFinite(x)||x<0||x>p.maxScreen||![1,.5].includes(fraction))throw new RangeError('defocus state');
  const diameter=p.diameter*fraction,blur=diameter*Math.abs(1-x/p.imageDistance);
  return {x,diameter,blur,fluxRatio:fraction**2,focalLength:1/(1/p.objectDistance+1/p.imageDistance)};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function defocusOutput(p,x,fraction){
  const s=defocusState(p,x,fraction);return 'x = '+x.toFixed(1)+' cm / ぼけ径 '+s.blur.toFixed(3)+' cm / 全光量 '+s.fluxRatio.toFixed(2)+' 倍';
}
export function defocusGraphic(p,x,fraction){
  const s=defocusState(p,x,fraction),L=190,axis=100,X=v=>L+5.8*v,Y=v=>axis+40*v,screen=X(x),image=X(p.imageDistance),object=X(-p.objectDistance);
  const end=s.diameter/2*(1-x/p.imageDistance),rad=s.blur*20,ap=s.diameter*20;
  const graphX=v=>42+365*v/p.maxScreen,graphY=v=>355-68*v;
  const curve=f=>'M'+graphX(0)+' '+graphY(p.diameter*f)+'L'+graphX(p.imageDistance)+' '+graphY(0)+'L'+graphX(p.maxScreen)+' '+graphY(defocusState(p,p.maxScreen,f).blur);
  return '<svg viewBox="0 0 440 412" role="img" aria-label="点光源から開口を通る光線、受光面、像位置とぼけ円。開口2種類のぼけ径のグラフ。"><path d="M12 100H417" stroke="#768591" stroke-dasharray="5 4"/><circle cx="'+object+'" cy="100" r="3" fill="#a4521c"/><text x="17" y="88">光源</text><path d="M'+L+' 38Q174 100 '+L+' 162Q206 100 '+L+' 38" stroke="#195f99" fill="#e7f1f5"/><path d="M'+L+' 19V'+(100-ap)+'M'+L+' '+(100+ap)+'V181" stroke="#344652" stroke-width="4"/><path d="M'+object+' 100L'+L+' '+Y(-s.diameter/2)+'L'+screen+' '+Y(-end)+'M'+object+' 100L'+L+' '+Y(s.diameter/2)+'L'+screen+' '+Y(end)+'" fill="none" stroke="#195f99" stroke-width="2"/><path d="M'+image+' 49V151" stroke="#a4521c" stroke-dasharray="4 3"/><text x="'+image+'" y="43" text-anchor="middle">像位置</text><path d="M'+screen+' 32V170" stroke="#344652" stroke-width="2" data-screen/><text x="'+screen+'" y="189" text-anchor="middle">受光面</text><circle cx="393" cy="100" r="41" fill="none" stroke="#aab6bd"/><circle cx="393" cy="100" r="'+Math.max(.8,rad)+'" fill="#f1d1a8" stroke="#a4521c" data-blur-diameter="'+s.blur.toFixed(6)+'"/><text x="393" y="153" text-anchor="middle">光の跡</text><text x="42" y="210">c (cm)</text><path d="M42 219V355H407" fill="none" stroke="#52616b"/><path d="M42 287H407M42 219H407" stroke="#d6dce1"/><text x="35" y="359" text-anchor="end">0</text><text x="35" y="291" text-anchor="end">1</text><text x="35" y="223" text-anchor="end">2</text><path d="'+curve(1)+'" fill="none" stroke="#195f99" stroke-width="2"/><path d="'+curve(.5)+'" fill="none" stroke="#a4521c" stroke-width="2" stroke-dasharray="5 3"/><path d="M'+graphX(x)+' 219V355" stroke="#768591" stroke-dasharray="3 3"/><circle cx="'+graphX(x)+'" cy="'+graphY(s.blur)+'" r="4" fill="#344652" data-graph-point/><text x="42" y="374" text-anchor="middle">0</text><text x="'+graphX(p.imageDistance)+'" y="374" text-anchor="middle">15</text><text x="407" y="374" text-anchor="middle">22.5</text><text x="225" y="391" text-anchor="middle">受光面の位置 x (cm)</text><text x="75" y="408" fill="#195f99">実線 2 cm</text><text x="240" y="408" fill="#a4521c">破線 1 cm</text></svg>';
}
export function defocusAnimation(a){
  const p=defocusParams(a.params);
  return '<section class="animation" data-animation-kind="defocus-circle" data-animation="'+esc(JSON.stringify(p))+'" aria-label="ぼけ円の解説アニメーション"><h4>受光面と開口</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-defocus-graphic>'+defocusGraphic(p,p.initialScreen,1)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">受光面 x (cm) <input data-time type="range" min="0" max="'+p.maxScreen+'" step="0.1" value="'+p.initialScreen+'"></label><label>開口<select data-aperture><option value="1">2 cm</option><option value="0.5">1 cm</option></select></label></div><output data-state aria-live="off">'+esc(defocusOutput(p,p.initialScreen,1))+'</output></section>';
}
