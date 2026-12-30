// MEC-122: ideal bead sliding down a fixed helix; SI units.
export function helixParams(raw){
 const p={...raw};
 for(const k of ['g','sin','cos','mu','v0','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(Math.abs(p.sin**2+p.cos**2-1)>1e-9||p.mu>=p.sin/p.cos||!Array.isArray(p.radii)||p.radii.length!==2||p.radii.some(r=>!Number.isFinite(r)||r<=0))throw new RangeError('helix');
 return p;
}
export function helixForces(p,r,v){
 const radial=v*v*p.cos*p.cos/r,normal=p.g*p.cos,N=Math.hypot(radial,normal),f=p.mu*N;
 return {radial,normal,N,f,a:p.g*p.sin-f};
}
export function helixTerminal(p,r){return Math.sqrt(r*Math.sqrt((p.g*p.sin/p.mu)**2-(p.g*p.cos)**2)/(p.cos*p.cos));}
export function helixState(raw,u,step=.02){
 const p=helixParams(raw);
 if(!Number.isFinite(u)||u<0||u>1||!Number.isFinite(step)||step<=0)throw new RangeError('time');
 const t=u*p.duration,n=Math.max(1,Math.ceil(t/step)),h=t/n;
 const beads=p.radii.map(r=>{
 let v=p.v0,s=0;
 const a=w=>helixForces(p,r,w).a;
 for(let i=0;i<n;i++){
 const k1=a(v),w2=v+h*k1/2,k2=a(w2),w3=v+h*k2/2,k3=a(w3),w4=v+h*k3,k4=a(w4);
 s+=h*(v+2*w2+2*w3+w4)/6;v+=h*(k1+2*k2+2*k3+k4)/6;
 }
 return {r,v,s,phi:s*p.cos/r,terminal:helixTerminal(p,r),...helixForces(p,r,v)};
 });
 return {t,beads};
}
const num=x=>x.toFixed(2);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function helixOutput(s){return '時刻 '+num(s.t)+' s ／ '+s.beads.map((q,i)=>'線'+(i+1)+'：速さ '+num(q.v)+' m/s、内向き抗力/m '+num(q.radial)+' m/s²、垂直成分/m '+num(q.normal)+' m/s²、接線加速度 '+num(q.a)+' m/s²').join(' ／ ');}
export function helixGraphic(p,s){
 const body=s.beads.map((q,i)=>{
 const cx=100+200*i,cy=81,R=49,x=cx+R*Math.cos(q.phi),y=cy+R*Math.sin(q.phi),f=40*Math.min(1,q.radial/12);
 return '<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="#236b99" stroke-width="2"/><circle cx="'+cx+'" cy="'+cy+'" r="2" fill="#344454"/><path d="M'+x+' '+y+'L'+(x-f*Math.cos(q.phi))+' '+(y-f*Math.sin(q.phi))+'" stroke="#a4521c" stroke-width="2" marker-end="url(#helix122arr)"/><circle data-helix-bead="'+i+'" cx="'+x+'" cy="'+y+'" r="5" fill="#a4521c"/><text x="'+cx+'" y="17" text-anchor="middle">R = '+num(q.r)+' m</text><text x="'+cx+'" y="149" text-anchor="middle">v = '+num(q.v)+' m/s</text><text x="'+cx+'" y="169" text-anchor="middle">Nᵣ/m = '+num(q.radial)+'</text><text x="'+cx+'" y="189" text-anchor="middle">N⊥/m = '+num(q.normal)+'</text><text x="'+cx+'" y="209" text-anchor="middle">a = '+num(q.a)+' m/s²</text>';
 }).join('');
 return '<svg viewBox="0 0 400 232" role="img" aria-label="二つのらせんの上面投影、球の速さと抗力成分"><defs><marker id="helix122arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#a4521c"/></marker></defs><g fill="#263746" font-size="12" style="paint-order:stroke;stroke:white;stroke-width:2px">'+body+'<text x="200" y="228" text-anchor="middle">抗力/質量の単位：m/s²</text></g></svg>';
}
export function helixAnimation(a){
 const p=helixParams(a.params),s=helixState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="helical-friction" data-animation="'+esc(JSON.stringify(p))+'"><h4>二つのらせんの運動</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-helix-graphic>'+helixGraphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時間の進み具合 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(helixOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
