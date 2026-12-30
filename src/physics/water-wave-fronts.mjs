// Steady plane-wave crests, and a separate nondispersive circular front model.
const eps=1e-10;
export function refraction(c1,c2,f,angle){
  if(![c1,c2,f,angle].every(Number.isFinite)||!(c1>0&&c2>0&&f>0&&angle>=0&&angle<90))throw new RangeError('wave conditions');
  const s1=Math.sin(angle*Math.PI/180),s2=c2/c1*s1;
  const kind=s2>1+eps?'none':s2>=1-eps?'critical':'transmit';
  return {kind,s1,s2,angle2:kind==='none'?null:Math.asin(Math.min(1,s2))*180/Math.PI,l1:c1/f,l2:c2/f,D:s1===0?null:c1/f/s1};
}
export function reflection(p,t){
  if(!Number.isFinite(t)||t<0||![p.c,p.d,p.p].every(x=>Number.isFinite(x)&&x>0))throw new RangeError('reflection conditions');
  const radius=p.c*t;
  return {radius,reflected:radius>=p.d-eps,first:p.d/p.c,direct:p.p/p.c,arrival:Math.hypot(2*p.d,p.p)/p.c};
}
export function crestSegments(nx,ny,wavelength,f,t,xmin,xmax,ymin,ymax){
  const corners=[[xmin,ymin],[xmin,ymax],[xmax,ymin],[xmax,ymax]].map(([x,y])=>(nx*x+ny*y)/wavelength-f*t);
  const result=[];
  for(let n=Math.ceil(Math.min(...corners)-eps);n<=Math.floor(Math.max(...corners)+eps);n++){
    const b=wavelength*(n+f*t),points=[];
    function add(x,y){if(x>=xmin-eps&&x<=xmax+eps&&y>=ymin-eps&&y<=ymax+eps&&!points.some(q=>Math.hypot(q[0]-x,q[1]-y)<eps))points.push([x,y]);}
    if(Math.abs(ny)>eps){add(xmin,(b-nx*xmin)/ny);add(xmax,(b-nx*xmax)/ny);}
    if(Math.abs(nx)>eps){add((b-ny*ymin)/nx,ymin);add((b-ny*ymax)/nx,ymax);}
    if(points.length>=1)result.push({n:n===0?0:n,points:points.slice(0,2)});
  }
  return result;
}
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const X=x=>210+520*x,Y=y=>112-520*y;
const line=(x1,y1,x2,y2,color='#195f99')=>'<path d="M'+X(x1)+' '+Y(y1)+'L'+X(x2)+' '+Y(y2)+'" stroke="'+color+'" stroke-width="1.8" fill="none"/>';
const circle=(x,y,r,color)=>'<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="'+(520*r)+'" fill="none" stroke="'+color+'" stroke-width="2"/>';
const arrow=(x,y,nx,ny)=>{const u=.07,v=.014,ex=x+u*nx,ey=y+u*ny;return line(x,y,ex,ey,'#344652')+line(ex,ey,ex-v*nx+v*.6*ny,ey-v*ny-v*.6*nx,'#344652')+line(ex,ey,ex-v*nx-v*.6*ny,ey-v*ny+v*.6*nx,'#344652');};
export function waterGraphic(p,mode,angle,t){
  if(mode==='reflect'){
    const s=reflection(p,t),clip='<defs><clipPath id="water-front-clip"><rect x="22.8" y="13.2" width="187.2" height="197.6"/></clipPath></defs>';
    return '<svg viewBox="0 0 420 224" role="img" aria-label="円形の直接波と壁から戻る反射波。">'+clip+'<rect x="22.8" y="13.2" width="187.2" height="197.6" fill="#eaf3fa"/><path d="M210 13V211" stroke="#52616b" stroke-width="3"/><g clip-path="url(#water-front-clip)">'+circle(-p.d,0,s.radius,'#195f99')+(s.reflected?circle(p.d,0,s.radius,'#a05a1b'):'')+'</g><g fill="#344652" font-size="13"><circle cx="'+X(-p.d)+'" cy="'+Y(0)+'" r="3"/><circle cx="'+X(-p.d)+'" cy="'+Y(p.p)+'" r="3"/><text x="'+(X(-p.d)-16)+'" y="'+(Y(0)+15)+'">S</text><text x="'+(X(-p.d)-16)+'" y="'+(Y(p.p)+14)+'">P</text><text x="218" y="25">壁</text><text x="230" y="194" fill="#195f99">直接波</text><text x="230" y="211" fill="#a05a1b">反射波</text></g><circle cx="'+X(p.d)+'" cy="'+Y(0)+'" r="3" fill="none" stroke="#75818b"/><text x="'+(X(p.d)+8)+'" y="'+(Y(0)+5)+'">S′</text></svg>';
  }
  const [a,b]=mode==='reverse'?[p.c2,p.c1]:[p.c1,p.c2],s=refraction(a,b,p.f,angle),nx1=Math.sqrt(1-s.s1*s.s1);
  const fronts=(nx,ny,l,x0,x1,color)=>crestSegments(nx,ny,l,p.f,t,x0,x1,-.18,.18).filter(o=>o.points.length===2).map(o=>line(...o.points[0],...o.points[1],color)).join('');
  const right=s.kind==='transmit'?fronts(Math.sqrt(1-s.s2*s.s2),s.s2,s.l2,0,.36,'#a05a1b'):'';
  return '<svg viewBox="0 0 420 224" role="img" aria-label="境界の両側の波面。青は入射、茶は屈折。"><rect x="22.8" y="18.4" width="187.2" height="187.2" fill="#eaf3fa"/><rect x="210" y="18.4" width="187.2" height="187.2" fill="#edf5ef"/>'+fronts(nx1,s.s1,s.l1,-.36,0,'#195f99')+right+'<path d="M210 18V206" stroke="#52616b" stroke-width="1.5"/>'+arrow(-.22,-.08,nx1,s.s1)+(s.kind==='transmit'?arrow(.12,-.08,Math.sqrt(1-s.s2*s.s2),s.s2):s.kind==='critical'?arrow(0,-.05,0,1):'')+'<g fill="#344652" font-size="12"><text x="24" y="13">入射側</text><text x="396" y="13" text-anchor="end">屈折側</text><text x="210" y="220" text-anchor="middle">境界</text>'+(s.kind==='none'?'<text x="301" y="110" text-anchor="middle">進行屈折波なし</text>':s.kind==='critical'?'<text x="301" y="110" text-anchor="middle">臨界：境界方向</text>':'')+'</g></svg>';
}
export function waterOutput(p,mode,angle,t){
  if(mode==='reflect'){const s=reflection(p,t);return 't = '+t.toFixed(2)+' s / 半径 '+s.radius.toFixed(3)+' m / '+(s.reflected?'反射波あり':'反射前')+' / P：直接 '+s.direct.toFixed(2)+' s・反射 '+s.arrival.toFixed(2)+' s';}
  const s=refraction(mode==='reverse'?p.c2:p.c1,mode==='reverse'?p.c1:p.c2,p.f,angle);
  return 't = '+t.toFixed(2)+' s / 入射 '+angle+'° / λ₁ = '+s.l1.toFixed(3)+' m・λ₂ = '+s.l2.toFixed(3)+' m（入射側・屈折側） / '+(s.kind==='none'?'進行屈折波なし':s.kind==='critical'?'臨界：90°':'屈折 '+s.angle2.toFixed(1)+'°');
}
export function waterAnimation(a){
  const p=a.params;
  return '<section class="animation" data-animation-kind="water-wave-fronts" data-animation="'+escape(JSON.stringify(p))+'" aria-label="水面波の屈折と反射"><h4>波面の移動</h4><p>'+escape(a.learningGoal)+'</p><figure><div data-water-front-graphic>'+waterGraphic(p,'forward',30,0)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label>配置 <select data-wave-mode><option value="forward">領域1 → 2</option><option value="reverse">領域2 → 1</option><option value="reflect">円形波の反射</option></select></label><label>入射角 <select data-wave-angle><option value="0">0°</option><option value="30" selected>30°</option><option value="40">40°</option><option value="41.810314895778596">41.8°（逆向きの臨界角）</option><option value="60">60°</option></select></label><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="1.2" step="0.01" value="0"></label></div><output data-state aria-live="off">'+escape(waterOutput(p,'forward',30,0))+'</output><p>'+escape(a.caption)+'</p></section>';
}
