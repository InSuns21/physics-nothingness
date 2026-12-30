export function differentialParams(p){
 for(const k of ['ell','w','d','v','B0','xMax','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 for(const k of ['a','b'])if(!Number.isFinite(p[k]))throw new RangeError(k);
 if(p.d<=p.w)throw new RangeError('d > w');
 const extent=p.xMax+(p.d+p.w)/2;
 // A sufficient lower bound for all selectable field models.
 if(p.B0-Math.abs(p.a)*extent-Math.abs(p.b)*extent*extent<=0)throw new RangeError('positive B required');
 return {...p,extent};
}
export function differentialState(p,X,mode='quadratic',dir=1){
 if(!Number.isFinite(X)||Math.abs(X)>p.xMax+1e-12||!['quadratic','linear','uniform'].includes(mode)||![-1,0,1].includes(dir))throw new RangeError('state');
 const a=mode==='uniform'?0:p.a,b=mode==='quadratic'?p.b:0,v=p.v*dir;
 const E=x=>-p.ell*p.w*v*(a+2*b*x),left=X-p.d/2,right=X+p.d/2;
 return {X,a,b,v,dir,mode,left,right,EL:E(left),ER:E(right),D:2*b*p.ell*p.w*p.d*v};
}
const f=x=>(Math.abs(x)<0.0005?0:x).toFixed(3);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function differentialOutput(s){return 'X '+f(s.X)+' m ／ 左 '+f(s.EL*1000)+' mV ／ 右 '+f(s.ER*1000)+' mV ／ 差 '+f(s.D*1000)+' mV';}
export function differentialMotion(p,s){
 const scale=350/(2*p.extent),X=x=>210+x*scale;
 let stripes='';
 for(let j=0;j<70;j++){
  const u=-p.extent+(j+.5)*2*p.extent/70,B=p.B0+s.a*u+s.b*u*u;
  stripes+='<rect x="'+(35+j*5)+'" y="25" width="5.1" height="136" fill="#3678aa" opacity="'+Math.min(.8,.06+.40*B)+'"/>';
 }
 const coil=(u,label,col)=>{
 const x=X(u),w=p.w*scale,h=p.ell*scale;
 return '<g fill="none" stroke="'+col+'" stroke-width="2.3"><path d="M'+(x-10)+' 84H'+(x-w/2)+'V'+(84+h)+'H'+(x+w/2)+'V84H'+(x+10)+'"/><circle cx="'+x+'" cy="84" r="10" fill="white"/></g><g fill="#263746" font-size="12" text-anchor="middle"><text x="'+x+'" y="88">V</text><text x="'+x+'" y="73">'+label+'</text><text x="'+(x-15)+'" y="103">−</text><text x="'+(x+15)+'" y="103">+</text></g>';
 };
 const center=X(s.X),lx=X(s.left),rx=X(s.right),arr=s.dir?'<path d="M'+(center-22*s.dir)+' 42H'+(center+22*s.dir)+'l'+(-7*s.dir)+' -5m'+(7*s.dir)+' 5l'+(-7*s.dir)+' 5" fill="none" stroke="#344755" stroke-width="2.4"/>':'<text x="'+center+'" y="46" text-anchor="middle" font-size="12">停止</text>';
 return '<svg viewBox="0 0 420 190" role="img" aria-label="非一様磁場中で剛体枠に固定した二つの独立コイル"><rect x="35" y="25" width="350" height="136" fill="#f3f7fa"/>'+stripes+'<g fill="#344755" font-size="12"><text x="35" y="16">磁場 B(x)（濃さで表示、手前向き）</text><text x="394" y="176">x</text></g><rect x="'+(lx-p.w*scale/2-5)+'" y="56" width="'+((p.d+p.w)*scale+10)+'" height="'+(40+p.ell*scale)+'" rx="4" fill="none" stroke="#687984" stroke-dasharray="5 3"/>'+coil(s.left,'左','#195f99')+coil(s.right,'右','#a54f22')+arr+'<path d="M35 171H385l-6-4m6 4-6 4" fill="none" stroke="#435462"/><path d="M'+center+' 148V178" stroke="#435462" stroke-dasharray="3 3"/><text x="'+center+'" y="188" font-size="12" text-anchor="middle">X</text></svg>';
}
export function differentialGraph(p,s){
 const lim=Math.max(1,p.ell*p.w*p.v*(Math.abs(p.a)+2*Math.abs(p.b)*p.extent)*1000,2*Math.abs(p.b)*p.ell*p.w*p.d*p.v*1000),X=u=>48+332*(u+p.xMax)/(2*p.xMax),Y=e=>105-78*e*1000/lim;
 const path=k=>'M'+X(-p.xMax)+' '+Y(differentialState(p,-p.xMax,s.mode,s.dir)[k])+'L'+X(p.xMax)+' '+Y(differentialState(p,p.xMax,s.mode,s.dir)[k]);
 const series=[['EL','#195f99',''],['ER','#a54f22','6 3'],['D','#32785d','2 4']];
 return '<svg viewBox="0 0 420 240" role="img" aria-label="位置に対する左電圧、右電圧と差"><path d="M48 24V183H380M48 105H385" stroke="#435462" fill="none"/><path d="M'+X(s.X)+' 24V183" stroke="#a9b5bf" stroke-dasharray="4 3"/>'+series.map(([k,c,d])=>'<path d="'+path(k)+'" fill="none" stroke="'+c+'" stroke-width="2.6" stroke-dasharray="'+d+'"/><circle cx="'+X(s.X)+'" cy="'+Y(s[k])+'" r="3.5" fill="'+c+'" stroke="white"/>').join('')+'<g font-size="12" fill="#263746"><text x="48" y="17">電圧 [mV]</text><text x="40" y="31" text-anchor="end">'+lim.toFixed(1)+'</text><text x="40" y="109" text-anchor="end">0</text><text x="40" y="187" text-anchor="end">−'+lim.toFixed(1)+'</text><text x="48" y="200" text-anchor="middle">−'+p.xMax.toFixed(2)+'</text><text x="214" y="200" text-anchor="middle">0</text><text x="380" y="200" text-anchor="middle">'+p.xMax.toFixed(2)+'</text><text x="380" y="215" text-anchor="end">X [m]</text><text x="48" y="233" fill="#195f99">実線：左</text><text x="153" y="233" fill="#a54f22">破線：右</text><text x="258" y="233" fill="#32785d">点線：差</text></g></svg>';
}
export function differentialAnimation(a){
 const p=differentialParams(a.params),s=differentialState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="em-037" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>二つのコイルの差動測定</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+differentialMotion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>中央</button><label class="slider-label">位置 X [m] <input type="range" data-time min="'+(-p.xMax)+'" max="'+p.xMax+'" step="0.005" value="0"></label><label>磁場 <select data-mode><option value="quadratic">二次</option><option value="linear">一次</option><option value="uniform">一様</option></select></label><label>速度 <select data-dir><option value="1">右向き</option><option value="-1">左向き</option><option value="0">停止</option></select></label></div><output data-state aria-live="off">'+esc(differentialOutput(s))+'</output><figure class="animation-graph"><div data-graph>'+differentialGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
