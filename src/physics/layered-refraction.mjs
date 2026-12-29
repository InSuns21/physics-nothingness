export const SAMPLES=[0,1/2,3/5,2/3,3/4,4/5,5/6,9/10,12/13];
const names={'transmit':'空気へ進む','critical-air':'液体・空気境界：臨界','tir-air':'液体・空気境界で全反射','critical-liquid':'ガラス・液体境界：臨界','tir-liquid':'ガラス・液体境界で全反射'};
export function layeredRay({ng,nl,dg,dl,c},u){
  if(![ng,nl,dg,dl,c,u].every(Number.isFinite)||!(ng>nl&&nl>1&&dg>0&&dl>0&&c>0&&u>=0&&u<1))throw new RangeError('layered ray');
  const h=ng*u,cg=Math.sqrt(1-u*u),xg=dg*u/cg,Lg=dg/cg,points=[[0,0],[xg,dg]],eps=1e-12;
  const result=(kind,x,time)=>({kind,x,time,points});
  if(h>nl+eps){points.push([2*xg,0]);return result('tir-liquid',2*xg,2*ng*Lg*1e-3/c);}
  if(Math.abs(h-nl)<=eps){points.push([xg+15,dg]);return result('critical-liquid',null,null);}
  const v=h/nl,cl=Math.sqrt(1-v*v),xl=dl*v/cl,Ll=dl/cl,x=xg+xl,y=dg+dl;
  points.push([x,y]);
  if(h>1+eps){points.push([xg+2*xl,dg],[2*x,0]);return result('tir-air',2*x,2*(ng*Lg+nl*Ll)*1e-3/c);}
  if(Math.abs(h-1)<=eps){points.push([x+15,y]);return result('critical-air',null,null);}
  points.push([x+10*h,y+10*Math.sqrt(1-h*h)]);
  return result('transmit',x,(ng*Lg+nl*Ll)*1e-3/c);
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function layeredOutput(p,index){
  const u=SAMPLES[index],r=layeredRay(p,u);
  const label='sin θ = '+u.toFixed(3)+' / '+names[r.kind];
  return r.x===null?label+' / 境界に沿う屈折方向（往復値は表示しない）':label+' / '+(r.kind==='transmit'?'下の境界まで':'上面へ戻るまで')+' x = '+r.x.toFixed(1)+' mm / t = '+(r.time*1e9).toFixed(3)+' ns';
}
export function layeredGraphic(p,index){
  const r=layeredRay(p,SAMPLES[index]),maxX=Math.max(...r.points.map(q=>q[0])),scale=Math.min(3.6,345/Math.max(1,maxX)),X=x=>52+scale*x,Y=y=>64+scale*y,yg=Y(p.dg),yl=Y(p.dg+p.dl),yb=Y(p.dg+p.dl+11);
  const path=r.points.map((q,i)=>(i?'L':'M')+X(q[0]).toFixed(3)+' '+Y(q[1]).toFixed(3)).join(' ');
  const segments=r.points.slice(1).map((q,i)=>{const a=r.points[i],dx=q[0]-a[0],dy=q[1]-a[1],len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,tx=X((q[0]+a[0])/2),ty=Y((q[1]+a[1])/2);return '<path d="M'+(tx-6*ux-3*uy)+' '+(ty-6*uy+3*ux)+'L'+tx+' '+ty+'L'+(tx-6*ux+3*uy)+' '+(ty-6*uy-3*ux)+'" stroke="#195f99" fill="none" stroke-width="1.5"/>';}).join('');
  return '<svg viewBox="0 0 440 270" role="img" aria-label="'+esc(names[r.kind])+'。上からガラス、液体、空気の境界と光路。"><g><rect x="48" y="12" width="12" height="12" fill="#dcebf7"/><text x="65" y="23">ガラス</text><rect x="155" y="12" width="12" height="12" fill="#d9eee8"/><text x="172" y="23">液体</text><rect x="252" y="12" width="12" height="12" fill="#f5f6f7" stroke="#aaa"/><text x="269" y="23">空気</text></g><rect x="42" y="64" width="375" height="'+(yg-64)+'" fill="#dcebf7"/><rect x="42" y="'+yg+'" width="375" height="'+(yl-yg)+'" fill="#d9eee8"/><rect x="42" y="'+yl+'" width="375" height="'+(yb-yl)+'" fill="#f5f6f7"/><path d="M42 64H417M42 '+yg+'H417M42 '+yl+'H417" fill="none" stroke="#435462"/><path d="M52 56V'+yb+'" stroke="#777" stroke-dasharray="4 4"/><text x="52" y="52" text-anchor="middle">O</text><path data-layered-ray d="'+path+'" fill="none" stroke="#195f99" stroke-width="2.5"/>'+segments+'<circle cx="52" cy="64" r="3" fill="#195f99"/><text x="42" y="253">縮尺：1 mm = '+scale.toFixed(2)+' 図内単位</text></svg>';
}
export function layeredAnimation(a){
  const p=a.params,i=p.index;
  return '<section class="animation" data-animation-kind="layered-refraction" data-animation="'+esc(JSON.stringify(p))+'" aria-label="多層媒質の屈折・全反射"><h4>入射角による光路の変化</h4><p>'+esc(a.learningGoal)+'</p><p>再生は離散的な入射条件の切り替えであり、光の伝播時間を表すものではない。</p><figure><div data-layered-graphic>'+layeredGraphic(p,i)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">入射条件 <input data-time type="range" min="0" max="'+(SAMPLES.length-1)+'" step="1" value="'+i+'"></label></div><output data-state aria-live="off">'+esc(layeredOutput(p,i))+'</output></section>';
}
