const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function ratioParams(p){
  if(![p.B1,p.B2,p.ratio].every(x=>Number.isFinite(x)&&x>0)||!Array.isArray(p.fields)||p.fields.length!==2||!p.fields.every(x=>Number.isFinite(x)&&x>0))throw Error('ratio params');
  return {B1:p.B1,B2:p.B2,ratio:p.ratio,fields:[...p.fields]};
}
export function ratioState(p,trial,phase){
  if(![0,1].includes(trial)||!Number.isFinite(phase)||phase<0||phase>1)throw Error('ratio state');
  const E=p.fields[trial],v=E/p.B1,omega=p.ratio*p.B2,r=v/omega,U=v*v/(2*p.ratio),phi=Math.PI*phase;
  return {E,v,r,U,omega,phase,t:phi/omega,x:r*Math.sin(phi),y:r*(Math.cos(phi)-1),vx:v*Math.cos(phi),vy:-v*Math.sin(phi),maxR:Math.max(...p.fields)/p.B1/omega,ratio:p.ratio};
}
export function ratioGraphic(s){
  const scale=70/s.maxR,rr=s.r*scale,X=x=>175+x*scale,Y=y=>48-y*scale;
  const trail=Array.from({length:101},(_,i)=>{const a=Math.PI*s.phase*i/100;return (i?'L':'M')+X(s.r*Math.sin(a)).toFixed(2)+' '+Y(s.r*(Math.cos(a)-1)).toFixed(2);}).join(' ');
  const x=X(s.x),y=Y(s.y),vx=25*s.vx/s.v,vy=-25*s.vy/s.v;
  return '<svg viewBox="0 0 400 225" role="img" aria-label="直進する電子と磁場中の半円軌道、現在位置と速度方向"><rect x="24" y="23" width="145" height="70" fill="#edf4f8" stroke="#52616b"/><rect x="175" y="23" width="198" height="184" fill="#f2f5f7" stroke="#52616b"/><g fill="#52616b" font-size="13">'+[200,240,280,320,360].flatMap(x=>[38,102,166,198].map(y=>'<text x="'+x+'" y="'+y+'">×</text>')).join('')+'</g><path d="M8 48H175" stroke="#195f99" stroke-width="2"/><path d="M98 39V13m-4 6 4-6 4 6M98 57v26m-4-6 4 6 4-6" fill="none" stroke="#52616b" stroke-width="1.5"/><path d="M175 48a'+rr+' '+rr+' 0 0 1 0 '+(2*rr)+'" stroke="#a7b4bc" stroke-dasharray="4 3" fill="none"/><path d="'+trail+'" stroke="#195f99" stroke-width="2.5" fill="none"/><circle cx="175" cy="'+(48+rr)+'" r="3" fill="#52616b"/><path d="M175 '+(48+rr)+'L'+x+' '+y+'" stroke="#52616b" stroke-dasharray="3 3"/><circle data-ratio-electron cx="'+x+'" cy="'+y+'" r="5" fill="#195f99"/><path d="M'+x+' '+y+'l'+vx+' '+vy+'" stroke="#a15220" stroke-width="2"/><g fill="#344652" font-size="13"><text x="30" y="18">速度選別</text><text x="190" y="18">磁場のみ</text><text x="26" y="113">力がつり合う</text><text x="26" y="137">×：奥向き磁場</text><text x="26" y="161">橙：速度方向</text></g></svg>';
}
export function ratioOutput(s){return 'v = '+(s.v/1e6).toFixed(3)+' × 10⁶ m/s、r = '+(s.r*100).toFixed(3)+' cm、e/m = '+(s.ratio/1e11).toFixed(3)+' × 10¹¹ C/kg、U = '+s.U.toFixed(2)+' V、t = '+(s.t*1e9).toFixed(2)+' ns';}
export function ratioAnimation(a){
  const p=ratioParams(a.params),s=ratioState(p,0,0);
  return '<section class="animation" data-animation-kind="electron-em-ratio" data-animation="'+esc(JSON.stringify(p))+'" aria-label="電子の比電荷測定"><p>'+esc(a.learningGoal)+'</p><div data-ratio-graphic>'+ratioGraphic(s)+'</div><div class="controls"><label>測定条件 <select data-ratio-trial><option value="0">1回目</option><option value="1">2回目</option></select></label><label class="slider-label">半周の進み具合 <input data-time type="range" min="0" max="1" step="0.005" value="0"></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button></div><output data-state aria-live="off">'+esc(ratioOutput(s))+'</output><p class="caption">'+esc(a.caption)+'</p></section>';
}
