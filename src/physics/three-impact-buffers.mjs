export function bufferParams(raw){
 const {M,m,u,D}=raw;
 if(![M,m,u,D].every(x=>Number.isFinite(x)&&x>0))throw new RangeError('buffer parameters');
 const mu=M*m/(M+m),E=mu*u*u/2,tau=D/u;
 return {M,m,u,D,mu,E,tau};
}
export function bufferState(p,q){
 if(!Number.isFinite(q)||q<0||q>5)throw new RangeError('buffer time');
 const s=q<Math.PI?{x:Math.sin(q),w:Math.cos(q),f:2*Math.sin(q)}:{x:-(q-Math.PI),w:-1,f:0};
 const r=q<2?{x:q-q*q/4,w:1-q/2,f:1}:{x:1,w:0,f:0};
 const v={x:-Math.expm1(-q),w:Math.exp(-q),f:2*Math.exp(-q)};
 return {q,t:q*p.tau,rows:[s,r,v].map(z=>({x:z.x*p.D,w:z.w*p.u,f:z.f*p.E/p.D}))};
}
const fmt=(x,n=2)=>(Math.abs(x)<1e-10?0:x).toFixed(n);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function bufferOutput(p,s){
 return 't = '+fmt(s.t,3)+' s / '+s.rows.map((z,i)=>['S','R','V'][i]+': x = '+fmt(Math.max(0,z.x),3)+' m, F = '+fmt(z.f/1000,2)+' kN').join(' / ');
}
export function bufferDevice(p,s){
 const rows=s.rows.map((z,i)=>{
  const y=42+i*64,d=z.x/p.D*55,a=120+d*p.M/(p.M+p.m),b=310-d*p.m/(p.M+p.m);
  const right=b,left=i===0&&s.q>=Math.PI?right-144:a+46,mid=(left+right)/2;
  const spring= i===0?'<path d="M'+left+' '+y+' l8 0 '+Array.from({length:6},(_,j)=>'l'+((right-left-16)/6)+' '+(j===0?-8:j===5?8:j%2===1?16:-16)).join(' ')+' L'+right+' '+y+'"/>':'<path d="M'+left+' '+y+' H'+mid+' M'+mid+' '+(y-12)+' V'+(y+12)+' M'+mid+' '+(y-12)+' H'+right+' V'+(y+12)+' H'+mid+'"/>'+(i===2?'<rect x="'+(mid+2)+'" y="'+(y-10)+'" width="'+(right-mid-4)+'" height="20" fill="#90d0df" stroke="none"/>':'');
  return '<g stroke="#344658" stroke-width="2" fill="none"><path d="M75 '+(y+20)+'H395"/><rect x="'+a+'" y="'+(y-15)+'" width="46" height="35" fill="#dbe9f3"/><rect x="'+b+'" y="'+(y-15)+'" width="46" height="35" fill="#dbe9f3"/>'+spring+'</g><text x="23" y="'+(y+5)+'" font-size="16" fill="#263746">'+['S','R','V'][i]+'</text><text x="'+(a+23)+'" y="'+(y+4)+'" text-anchor="middle" font-size="12" fill="#263746">B</text><text x="'+(b+23)+'" y="'+(y+4)+'" text-anchor="middle" font-size="12" fill="#263746">A</text>';
 }).join('');
 return '<svg viewBox="0 0 420 210" role="img" aria-label="三種類の部品での台車の相対運動">'+rows+'</svg>';
}
export function bufferGraph(p,s){
 const X=q=>44+q*62,Y=f=>158-55*f;
 const colors=['#216b99','#a64b21','#20806d'];
 const curve=i=>Array.from({length:151},(_,j)=>{const q=5*j/150,f=bufferState(p,q).rows[i].f*p.D/p.E;return (j?'L':'M')+X(q)+' '+Y(f);}).join(' ');
 const paths=colors.map((color,i)=>'<path d="'+(i===1?'M44 103H168V158H354':curve(i))+'" stroke="'+color+'" stroke-width="2.5" fill="none"/><circle cx="'+X(s.q)+'" cy="'+Y(s.rows[i].f*p.D/p.E)+'" r="4" fill="'+color+'" stroke="white"/>').join('');
 return '<svg viewBox="0 0 400 195" role="img" aria-label="接触後の時刻と各部品の力の時間変化"><path d="M44 35V158H370M44 48H354M44 103H354" fill="none" stroke="#9aa7b1" stroke-dasharray="3 3"/>'+paths+'<g font-size="13" fill="#263746"><text x="12" y="22">F / (E/D)</text><text x="29" y="52">2</text><text x="29" y="107">1</text><text x="30" y="174">0</text><text x="347" y="180">t / τ</text><text x="155" y="65" fill="#216b99">S</text><text x="115" y="95" fill="#a64b21">R</text><text x="85" y="130" fill="#20806d">V</text></g></svg>';
}
export function bufferAnimation(a){
 const p=bufferParams(a.params),s=bufferState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="three-impact-buffers" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="衝突装置の比較"><h4>三種類の部品の比較</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-buffer-device>'+bufferDevice(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">接触からの時間（t / τ） <input data-time type="range" min="0" max="5" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(bufferOutput(p,s))+'</output><figure class="animation-graph"><div data-buffer-graph>'+bufferGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
