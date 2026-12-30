const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function staircaseLanding(p,u){
 if(!Number.isFinite(u)||u<=0)throw RangeError('speed');
 const k=2*u*u*p.h/(p.g*p.w*p.w),near=Math.round(k),edge=near>=1&&Math.abs(k-near)<1e-10,n=edge?near:Math.max(1,Math.ceil(k)),t=Math.sqrt(2*n*p.h/p.g);
 return {k,n,t,x:edge?n*p.w:u*t,y:n*p.h,edge};
}
export function staircaseParams(p){
 if(!['h','w','g','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!Array.isArray(p.speeds)||!p.speeds.length||!p.speeds.every(u=>Number.isFinite(u)&&u>0)||!p.speeds.includes(p.initial))throw RangeError('stair params');
 const maxN=Math.max(...p.speeds.map(u=>staircaseLanding(p,u).n));
 if(maxN>12)throw RangeError('too many steps');
 return {...p,maxN};
}
export function staircaseState(p,u,s){
 if(!Number.isFinite(s)||s<0||s>1)throw RangeError('progress');
 const hit=staircaseLanding(p,u),t=s*hit.t;
 return {...hit,t,flightTime:hit.t,x:s===1?hit.x:u*t,y:s===1?hit.y:p.g*t*t/2,hitX:hit.x,hitY:hit.y,landed:s===1};
}
export function staircaseOutput(p,u,s){const q=staircaseState(p,u,s);return 'u = '+u.toFixed(2)+' m/s / t = '+q.t.toFixed(3)+' s / x = '+q.x.toFixed(3)+' m / y = '+q.y.toFixed(3)+' m / 第'+q.n+'段'+(q.landed?(q.edge?'の右端に接触':'に接触'):'へ飛行中');}
export function staircaseGraphic(p,u,s){
 const q=staircaseState(p,u,s),f=x=>x.toFixed(2),count=p.maxN+1,ox=36,oy=20,dx=285/count,dy=155/count,X=x=>ox+dx*x/p.w,Y=y=>oy+dy*y/p.h;
 let stair='M8 '+oy+'H'+ox,labels='';
 for(let i=1;i<=count;i++){stair+='V'+f(oy+i*dy)+'H'+f(ox+i*dx);labels+='<text x="'+f(ox+(i-.5)*dx)+'" y="'+f(oy+i*dy+12)+'" text-anchor="middle">'+i+'</text>';}
 stair+='V202H8Z';
 let curve='';for(let i=0;i<=80;i++){let a=staircaseState(p,u,i/80);curve+=(i?'L':'M')+f(X(a.x))+' '+f(Y(a.y));}
 return '<svg viewBox="0 0 340 216" role="img" aria-label="階段状の踏面と水平投射の放物線、現在位置と最初の接触点"><path d="'+stair+'" fill="#e5ebef" stroke="#344658" stroke-width="1.5"/><path d="'+curve+'" stroke="#24678b" fill="none" stroke-width="2"/><path d="M'+f(X(q.hitX))+' '+oy+'V'+f(Y(q.hitY))+'H'+ox+'" stroke="#94a3b8" fill="none" stroke-dasharray="4 4"/><circle data-stair-contact cx="'+f(X(q.hitX))+'" cy="'+f(Y(q.hitY))+'" r="5" fill="none" stroke="#a64b21" stroke-width="1.7"/><circle data-stair-ball cx="'+f(X(q.x))+'" cy="'+f(Y(q.y))+'" r="3.5" fill="#24678b"/><g font-size="11" fill="#263746">'+labels+'<text x="27" y="15">O</text><text x="290" y="14">x →</text><text x="14" y="47">y ↓</text><text x="183" y="211">○：初接触位置</text></g></svg>';
}
export function staircaseAnimation(a){
 const p=staircaseParams(a.params),opts=p.speeds.map(u=>'<option value="'+u+'"'+(u===p.initial?' selected':'')+'>'+u.toFixed(1)+' m/s</option>').join('');
 return '<section class="animation" data-animation-kind="staircase-projectile" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="階段への水平投射"><h4>速度と最初の接触段</h4><figure><div data-stair-graphic>'+staircaseGraphic(p,p.initial,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>飛出速度 <select data-stair-speed>'+opts+'</select></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>初期状態</button><label class="slider-label">飛行の進行 <input data-time type="range" min="0" max="1" step="0.005" value="0"></label><button type="button" data-stair-hit>接触時点</button></div><output data-state aria-live="off">'+esc(staircaseOutput(p,p.initial,0))+'</output><p>'+esc(a.learningGoal)+'</p></section>';
}
