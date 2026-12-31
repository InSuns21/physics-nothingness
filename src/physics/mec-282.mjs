export function rotorParams(p){
 for(const k of ['mass','d','r','g','k','limit'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(p.k<5)throw new RangeError('slack');
 return {...p,ell:Math.hypot(p.d,p.r)};
}
export function rotorState(p,theta){
 const z=p.r*(1-Math.cos(theta)),v2=p.g*p.r*(p.k-2+2*Math.cos(theta));
 const F=p.mass*p.ell/(2*p.r)*(v2/p.r+p.g*Math.cos(theta));
 return {theta,z,v:Math.sqrt(v2),F:Math.max(0,F),y:p.r*Math.sin(theta),height:-p.r*Math.cos(theta)};
}
export function rotorTrajectory(p,n=720){
 let t=0;const samples=[0],step=2*Math.PI/n;
 for(let i=0;i<n;i++){t+=p.r*step/rotorState(p,(i+.5)*step).v;samples.push(t);}
 return {samples,duration:t,n};
}
export function rotorAt(p,tr,t){
 t=Math.max(0,Math.min(tr.duration,t));let lo=0,hi=tr.n;
 while(hi-lo>1){const j=(hi+lo)>>1;if(tr.samples[j]<=t)lo=j;else hi=j;}
 return rotorState(p,2*Math.PI/tr.n*(lo+(t-tr.samples[lo])/(tr.samples[hi]-tr.samples[lo])));
}
export function rotorFromForces(m,d,g,bottom,top){
 const k=(bottom-top)/(3*m*g);if(k<=1)throw new RangeError('geometry');
 const r=d/Math.sqrt(k*k-1),ell=k*r,V=Math.sqrt(r*(2*r*bottom/(m*ell)-g));
 return {r,ell,V};
}
export const pullFraction=(p,delta)=>p.ell*delta/(p.r*p.r);
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const f=x=>(Math.abs(x)<1e-10?0:x).toFixed(3);
export function rotorOutput(p,s){return '高さ '+f(s.z)+' m ／ 速さ '+f(s.v)+' m/s ／ 片手の張力 '+f(s.F)+' N';}
export function rotorMotion(p,s){
 const scale=86/p.d,rr=p.r*scale,cx=150,cy=105,left=cx-86,right=cx+86,side=360,fy=cy-s.height*scale,sx=side+s.y*scale;
 return '<svg viewBox="0 0 450 215" role="img" aria-label="正面と右側面の球の位置。左右の穴は固定。"><g fill="#dce4eb" stroke="#475569"><path d="M'+(left-8)+' 17H'+(left+8)+'V100H'+(left-8)+'ZM'+(left-8)+' 110H'+(left+8)+'V193H'+(left-8)+'ZM'+(right-8)+' 17H'+(right+8)+'V100H'+(right-8)+'ZM'+(right-8)+' 110H'+(right+8)+'V193H'+(right-8)+'Z"/></g><g stroke="#94a3b8" fill="none" stroke-dasharray="4 4"><path d="M'+left+' '+cy+'H'+right+'"/><circle cx="'+side+'" cy="'+cy+'" r="'+rr+'"/></g><g stroke="#475569" stroke-width="2" fill="none"><path d="M18 '+cy+'H'+left+'L'+cx+' '+fy+'L'+right+' '+cy+'H282"/><path d="M'+side+' '+cy+'L'+sx+' '+fy+'"/></g><g fill="#e3ad68" stroke="#754f23" stroke-width="1.4"><circle data-front cx="'+cx+'" cy="'+fy+'" r="6"/><circle data-side cx="'+sx+'" cy="'+fy+'" r="6"/></g><circle cx="'+side+'" cy="'+cy+'" r="3" fill="#475569"/><g fill="#334155" font-size="13"><text x="150" y="207" text-anchor="middle">正面</text><text x="360" y="207" text-anchor="middle">右側面</text><text x="12" y="94">手</text><text x="272" y="94">手</text><text x="352" y="98">O</text></g></svg>';
}
export function rotorGraph(p,s){
 const bottom=rotorState(p,0).F,top=rotorState(p,Math.PI).F,max=Math.max(p.limit,bottom,1),X=z=>48+235*z/(2*p.r),Y=F=>155-125*F/max;
 return '<svg viewBox="0 0 340 195" role="img" aria-label="高さに対する張力の直線グラフ。現在位置を点で表示。"><path d="M48 17V155H300" fill="none" stroke="#475569"/><path d="M48 '+Y(bottom)+'L283 '+Y(top)+'" stroke="#236b99" stroke-width="2.5" fill="none"/><path d="M48 '+Y(p.limit)+'H283" stroke="#a34c26" stroke-dasharray="4 4" fill="none"/><circle data-point cx="'+X(s.z)+'" cy="'+Y(s.F)+'" r="5" fill="#e3ad68" stroke="#754f23"/><g fill="#334155" font-size="13"><text x="10" y="15">張力 (N)</text><text x="42" y="'+(Y(bottom)+4)+'" text-anchor="end">'+bottom.toFixed(1)+'</text><text x="42" y="159" text-anchor="end">0</text><text x="283" y="172" text-anchor="middle">'+(2*p.r).toFixed(2)+'</text><text x="315" y="190" text-anchor="end">高さ (m)</text><text x="291" y="'+(Y(p.limit)+4)+'" fill="#a34c26">上限</text></g></svg>';
}
export function rotorAnimation(a){
 const p=rotorParams(a.params),s=rotorState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="mec-282" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>二本の糸で支えた回転</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+rotorMotion(p,s)+'</div></figure><div class="controls"><label class="slider-label">半径 (m) <input data-radius type="range" min="0.25" max="0.35" step="0.01" value="'+p.r+'"><span data-radius-value>'+p.r.toFixed(2)+'</span></label></div><div class="controls"><label class="slider-label">初速度の二乗 / (gr) <input data-k type="range" min="5" max="8" step="0.1" value="'+p.k+'"><span data-k-value>'+p.k.toFixed(1)+'</span></label></div><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button></div><div class="controls"><label class="slider-label">経過時間 <input data-time type="range" min="0" max="1000" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(rotorOutput(p,s))+'</output><p data-condition></p><figure class="animation-graph"><div data-graph>'+rotorGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
