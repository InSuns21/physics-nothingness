export const RATIOS=[1.25,1.5,2,3,5];
export function imagingState({f,L,d,wavelength},ratio){
  if(![f,L,d,wavelength,ratio].every(Number.isFinite)||!(f>0&&L>0&&d>0&&wavelength>0&&ratio>1))throw new RangeError('real image');
  const a=f*ratio,b=f*a/(a-f),M=b/a,dx=wavelength*L/d;
  return {a,b,M,dx,dX:M*dx,D:a+b};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function imagingOutput(p,i){
  const s=imagingState(p,RATIOS[i]);return 'a = '+s.a.toFixed(3)+' m / b = '+s.b.toFixed(3)+' m / M = '+s.M.toFixed(3)+' / A = '+(s.dx*1000).toFixed(3)+' mm / B = '+(s.dX*1000).toFixed(3)+' mm';
}
export function imagingGraphic(p,i){
  const s=imagingState(p,RATIOS[i]),xa=48,xb=392,xl=xa+(xb-xa)*s.a/s.D,xf=xl+(xb-xa)*p.f/s.D,y=95,h=10,yi=y+s.M*h;
  const rays='<path d="M'+xa+' '+(y-h)+'L'+xl+' '+y+'L'+xb+' '+yi+'M'+xa+' '+(y-h)+'H'+xl+'L'+xb+' '+yi+'" fill="none" stroke="#195f99" stroke-width="2"/>';
  const fringe=(x,step)=>Array.from({length:9},(_,i)=>i-4).map(k=>'<line x1="'+x+'" y1="'+(251+k*step)+'" x2="'+(x+86)+'" y2="'+(251+k*step)+'" stroke="#195f99" stroke-width="1.5"/>').join('');
  const step=10,base='<rect x="74" y="201" width="86" height="100" fill="#f0f3f5" stroke="#435462"/><rect x="279" y="201" width="86" height="100" fill="#f0f3f5" stroke="#435462"/>';
  const clipped=(x,spacing)=>Array.from({length:81},(_,k)=>k-40).filter(k=>Math.abs(k*spacing)<=48).map(k=>'<line x1="'+x+'" y1="'+(251+k*spacing)+'" x2="'+(x+86)+'" y2="'+(251+k*spacing)+'" stroke="#195f99" stroke-width="1.3"/>').join('');
  return '<svg viewBox="0 0 440 335" role="img" aria-label="凸レンズの倒立実像の光線と、AとBの縞間隔"><path d="M26 95H414" stroke="#777" stroke-dasharray="5 4"/><path d="M48 39V151M392 39V151" stroke="#435462" stroke-width="2"/><path d="M'+xl+' 35Q'+(xl-13)+' 95 '+xl+' 155Q'+(xl+13)+' 95 '+xl+' 35Z" fill="#dcebf7" stroke="#195f99"/>'+rays+'<circle cx="'+xf+'" cy="95" r="3" fill="#a4521c"/><text x="'+xf+'" y="115" text-anchor="middle">F</text><circle cx="'+xa+'" cy="'+(y-h)+'" r="3" fill="#195f99"/><circle cx="'+xb+'" cy="'+yi+'" r="3" fill="#195f99"/><g text-anchor="middle"><text x="48" y="26">A</text><text x="'+xl+'" y="26">レンズ</text><text x="392" y="26">B</text><text x="117" y="193">Aの明線</text><text x="322" y="193">Bの明線</text></g>'+base+fringe(74,step)+clipped(279,step*s.M)+'<text x="117" y="321" text-anchor="middle">'+(s.dx*1000).toFixed(2)+' mm</text><text x="322" y="321" text-anchor="middle">'+(s.dX*1000).toFixed(2)+' mm</text></svg>';
}
export function imagingAnimation(a){
  const p=a.params,i=p.index;return '<section class="animation" data-animation-kind="fringe-imaging" data-animation="'+esc(JSON.stringify(p))+'" aria-label="干渉縞の結像"><h4>結像位置と縞間隔</h4><p>'+esc(a.learningGoal)+'</p><p>再生時はAを固定し、各レンズ位置でBも移動して実像を結ぶ。最初と最後の条件ではA・B間隔が同じになる。</p><figure><div data-imaging-graphic>'+imagingGraphic(p,i)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">結像条件 <input data-time type="range" min="0" max="4" step="1" value="'+i+'"></label></div><output data-state aria-live="off">'+esc(imagingOutput(p,i))+'</output></section>';
}
