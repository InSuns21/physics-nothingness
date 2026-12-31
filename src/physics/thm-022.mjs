// Quasi-static displacement, not time. All physical quantities are SI.
export function thm022Params(p){
 if(!['V0','S','p0','r0','m','maxX','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.S*p.maxX>=p.V0)throw new RangeError('THM-022 parameters');
 return {...p};
}
export function thm022State(p,t){
 if(!Number.isFinite(t)||t<0||t>1)throw new RangeError('THM-022 fraction');
 const x=p.maxX*t,VA=p.V0-p.S*x,VB=p.V0+p.S*x,pA=p.p0*(p.V0/VA)**(5/3),r=p.r0+x;
 const omega=Math.sqrt(p.S*(pA-p.p0)/(p.m*r)),WA=1.5*(pA*VA-p.p0*p.V0),WB=p.p0*p.S*x,WC=WA-WB,QB=2.5*WB;
 return {x,VA,VB,pA,r,omega,WA,WB,WC,QB};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const f=(x,n=2)=>x.toFixed(n);
export function thm022Output(s){return '外向き変位 '+f(s.x,3)+' m / A '+f(s.VA*1000,2)+' L・'+f(s.pA/1000)+' kPa / B '+f(s.VB*1000,2)+' L / 角速度 '+f(s.omega)+' rad/s / 遠心力の仕事 '+f(s.WC)+' J / Bへの熱 '+f(s.QB)+' J';}
export function thm022Graphic(p,s){
 const L=p.V0/p.S,scale=270/(2*L),start=90,mid=start+(L+s.x)*scale,end=start+270,axis=start-(p.r0-L)*scale;
 const label=(x,y,v)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+v+'</text>';
 const mf='font-family="Times New Roman, Liberation Serif, Times, serif" font-style="italic"';
 return '<svg viewBox="0 0 400 166" role="img" aria-label="回転軸から外側への半径方向断面。Bの加熱に伴いピストンが外側へ動きAが縮む。"><path d="M'+axis+' 30V142" stroke="#64748b" stroke-dasharray="4 4"/><rect x="'+start+'" y="52" width="270" height="67" fill="#fff" stroke="#344658" stroke-width="2"/><rect x="'+(start+1)+'" y="53" width="'+(mid-start-1)+'" height="65" fill="#ffedd5"/><rect x="'+mid+'" y="53" width="'+(end-mid-1)+'" height="65" fill="#dbeafe"/><rect data-piston x="'+(mid-3)+'" y="53" width="6" height="65" fill="#aab8c2" stroke="#344658"/><path d="M'+(start+2)+' 55V116" stroke="#a64b21" stroke-width="4"/><path d="M'+axis+' 40H'+mid+'M'+axis+' 36v8M'+mid+' 36v8" stroke="#344658" fill="none"/><path d="M'+axis+' 124H'+end+'" stroke="#64748b" stroke-dasharray="4 4"/><g font-size="13" fill="#263746">'+label(axis,153,'回転軸')+label((start+mid)/2,87,'B')+label((mid+end)/2,87,'A')+label(start+25,137,'熱源')+'<text x="'+((axis+mid)/2)+'" y="33" text-anchor="middle" '+mf+'>r</text><text x="363" y="153" text-anchor="end">外向き →</text></g></svg>';
}
export function thm022Graph(p,s){
 const minV=1-p.S*p.maxX/p.V0,maxV=2-minV,maxP=minV**(-5/3),X=v=>44+310*v/maxV,Y=v=>151-120*v/maxP;
 const a=Array.from({length:61},(_,i)=>{const v=1-(1-minV)*i/60;return X(v)+','+Y(v**(-5/3));});
 const va=s.VA/p.V0,vb=s.VB/p.V0,pa=s.pA/p.p0;
 const mf='font-family="Times New Roman, Liberation Serif, Times, serif" font-style="italic"';
 return '<svg viewBox="0 0 380 192" role="img" aria-label="規格化した圧力体積図上でAの断熱圧縮とBの定圧膨張を表示"><path d="M44 20V151H355" stroke="#344658" fill="none"/><polyline points="'+a.join(' ')+'" stroke="#195f99" stroke-width="2" fill="none"/><path d="M'+X(1)+' '+Y(1)+'H'+X(maxV)+'" stroke="#a64b21" stroke-width="2"/><circle data-point-a cx="'+X(va)+'" cy="'+Y(pa)+'" r="4" fill="#195f99"/><circle data-point-b cx="'+X(vb)+'" cy="'+Y(1)+'" r="4" fill="#a64b21"/><g fill="#263746" font-size="12"><text x="8" y="15" '+mf+'>p/p<tspan baseline-shift="sub" font-size="72%" font-style="normal">0</tspan></text><text x="40" y="'+(Y(1)+4)+'" text-anchor="end">1</text><text x="'+X(1)+'" y="166" text-anchor="middle">1</text><text x="'+X(minV)+'" y="166" text-anchor="middle">'+f(minV,2)+'</text><text x="'+X(maxV)+'" y="166" text-anchor="middle">'+f(maxV,2)+'</text><text x="352" y="185" text-anchor="end" '+mf+'>V/V<tspan baseline-shift="sub" font-size="72%" font-style="normal">0</tspan></text><text x="'+(X(minV)+10)+'" y="29">A</text><text x="'+X(maxV)+'" y="'+(Y(1)-8)+'" text-anchor="end">B</text></g></svg>';
}
export function thm022Animation(a){
 const p=thm022Params(a.params),s=thm022State(p,0);
 return '<section class="animation" data-animation-kind="thm-022" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="円盤の回転とピストンの準静的移動"><h4>回転角速度と二室の変化</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-thm022-graphic>'+thm022Graphic(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">変位の割合 <input data-time type="range" min="0" max="1" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(thm022Output(s))+'</output><figure><div data-thm022-graph>'+thm022Graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
