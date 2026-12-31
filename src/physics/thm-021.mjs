export function thm021Params(p){
 for(const k of ['S','SAux','h','P0','rho','g','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 return {...p,pA:p.P0+p.rho*p.g*p.h,pC:p.P0+p.rho*p.g*p.h*p.S/(p.S+p.SAux),V0:p.S*p.h};
}
export function thm021State(p,t){
 if(!Number.isFinite(t)||t<0||t>4)throw new RangeError('stage');
 const {S,SAux:A,h,pA,pC,V0}=p;
 let z,d,y,pressure,work,phase;
 if(t<=1){z=h*(1+t);d=h;y=0;pressure=pA;work=pA*V0*t;phase='閉弁・加熱';}
 else if(t<=2){z=2*h;y=S*h/(S+A)*(t-1);d=h-A*y/S;pressure=pA;work=pA*V0;phase='開弁・水の移動';}
 else if(t<=3){z=2*h;y=d=S*h/(S+A);pressure=pA+(pC-pA)*(t-2);work=pA*V0;phase='停止・冷却';}
 else {const x=h*(t-3);z=2*h-x;y=S*(h-x)/(S+A);d=x+y;pressure=pC+(pA-pC)*x/h;work=pA*V0-S*(pC*x+(pA-pC)*x*x/(2*h));phase='下降・冷却';}
 const volume=S*z,heat=work+1.5*(pressure*volume-pA*V0);
 return {t,z,d,y,pressure,volume,work,heat,phase};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
export function thm021Output(s){return s.phase+' ｜ 圧力 '+(s.pressure/1000).toFixed(2)+' kPa ｜ 累積仕事 '+s.work.toFixed(2)+' J ｜ 累積熱 '+s.heat.toFixed(2)+' J';}
export function thm021Graphic(p,s){
 const k=60/p.h,z=v=>250-k*v, L=48,W=110,R=158,AL=246,AR=462;
 const yp=z(s.z),ym=z(s.z+s.d),ya=z(2*p.h+s.y),port=z(2*p.h);
 return '<svg viewBox="0 0 500 310" role="img" aria-label="水載せピストンと補助筒の操作段階">'+
 '<rect x="'+(L+1)+'" y="'+yp+'" width="'+(W-2)+'" height="'+(250-yp)+'" fill="#ffedd5"/>'+
 '<rect x="'+(L+1)+'" y="'+ym+'" width="'+(W-2)+'" height="'+(yp-ym)+'" fill="#dbeafe"/>'+
 '<rect x="'+(AL+1)+'" y="'+ya+'" width="'+(AR-AL-2)+'" height="'+(port-ya)+'" fill="#dbeafe"/>'+
 '<path d="M'+L+' 42V250H'+R+'V42M'+AL+' 42V'+port+'H'+AR+'V42" fill="none" stroke="#344658" stroke-width="2.5"/>'+
 '<path d="M'+R+' '+port+'H'+AL+'" stroke="#344658" stroke-width="5"/><path d="M'+(L-5)+' '+port+'H'+(L+12)+'M'+(R-12)+' '+port+'H'+(R+5)+'" stroke="#344658" stroke-width="4"/>'+
 '<rect data-piston="main" x="'+L+'" y="'+(yp-2)+'" width="'+W+'" height="5" fill="#9daebc" stroke="#344658"/>'+
 '<path data-water="main" d="M'+L+' '+ym+'H'+R+'" stroke="#2563a0" stroke-width="1.8"/><path data-water="aux" d="M'+AL+' '+ya+'H'+AR+'" stroke="#2563a0" stroke-width="1.8"/>'+
 '<circle cx="202" cy="'+port+'" r="8" fill="white" stroke="#344658" stroke-width="2"/>'+
 (s.t<=1||s.t>=4?'<path d="M196 '+(port-6)+'L208 '+(port+6)+'M208 '+(port-6)+'L196 '+(port+6)+'" stroke="#a64b21" stroke-width="2"/>':'<path d="M194 '+port+'H210" stroke="#2563a0" stroke-width="2"/>')+
 '<g font-size="14" fill="#263746" paint-order="stroke fill" stroke="white" stroke-width="2"><text x="103" y="28" text-anchor="middle">主筒</text><text x="354" y="28" text-anchor="middle">補助筒</text><text x="103" y="238" text-anchor="middle">気体</text><text x="202" y="'+(port-15)+'" text-anchor="middle">'+(s.t<=1||s.t>=4?'閉':'開')+'</text><text x="103" y="278" text-anchor="middle">水深 '+s.d.toFixed(3)+' m</text><text x="354" y="278" text-anchor="middle">水深 '+s.y.toFixed(3)+' m</text><text x="250" y="302" text-anchor="middle">幅は模式表示</text></g></svg>';
}
export function thm021Graph(p,s){
 const X=v=>95+270*(v-p.V0)/p.V0,Y=q=>168-100*(q-p.pC)/(p.pA-p.pC);
 return '<svg viewBox="0 0 420 228" role="img" aria-label="圧力体積サイクルと現在の状態"><path d="M75 22V190H398" fill="none" stroke="#344658" stroke-width="1.5"/><path d="M95 68H365V168Z" fill="#dbeafe" stroke="#2563a0" stroke-width="2.5"/><circle data-state-point cx="'+X(s.volume)+'" cy="'+Y(s.pressure)+'" r="5" fill="#a64b21" stroke="white" stroke-width="1.5"/><g font-size="13" fill="#263746" paint-order="stroke fill" stroke="white" stroke-width="2"><text x="73" y="72" text-anchor="end">'+(p.pA/1000).toFixed(2)+'</text><text x="73" y="172" text-anchor="end">'+(p.pC/1000).toFixed(2)+'</text><text x="95" y="205" text-anchor="middle">'+(1000*p.V0).toFixed(1)+'</text><text x="365" y="205" text-anchor="middle">'+(2000*p.V0).toFixed(1)+'</text><text x="78" y="16">圧力 (kPa)</text><text x="400" y="222" text-anchor="end">体積 (L)</text><text x="95" y="60">A</text><text x="373" y="64">B</text><text x="373" y="171">C</text></g><path d="M70 178l10 4-10 4" stroke="#344658" fill="none"/></svg>';
}
export function thm021Animation(a){
 const p=thm021Params(a.params),s=thm021State(p,0);
 return '<section class="animation animation-focus" data-animation-kind="thm-021" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="水を移して戻すサイクル"><h4>水の移動と仕事の変化</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-thm021-graphic>'+thm021Graphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">操作段階 <input data-time type="range" min="0" max="4" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(thm021Output(s))+'</output><figure><div data-thm021-graph>'+thm021Graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
