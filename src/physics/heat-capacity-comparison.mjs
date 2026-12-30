// Comparison of quasi-static states, not a heating-rate model.
export function comparisonParams(p){
 if(!['n','R','T0','p0','maxDeltaT','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!Number.isFinite(p.K)||p.K<0)throw new RangeError('heat capacity comparison parameters');
 return {...p,V0:p.n*p.R*p.T0/p.p0};
}
export function comparisonState(p,dT){
 if(!Number.isFinite(dT)||dT<0||dT>p.maxDeltaT)throw new RangeError('temperature rise');
 const U=1.5*p.n*p.R*dT,container=p.K*dT,work=p.n*p.R*dT;
 return {dT,T:p.T0+dT,U,container,work,QA:U+container,QB:U+container+work,VA:p.V0,VB:p.V0+work/p.p0,PA:p.p0*(1+dT/p.T0),PB:p.p0};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const f=(x,d=2)=>x.toFixed(d);
export function comparisonOutput(s){
 return '温度上昇 = '+f(s.dT)+' K / A 供給 = '+f(s.QA)+' J / B 供給 = '+f(s.QB)+' J / 内部エネルギー増加 = '+f(s.U)+' J / 容器 = '+f(s.container)+' J / B 仕事 = '+f(s.work)+' J / B 体積増加 = '+f((s.VB-s.VA)*1000,3)+' L';
}
export function comparisonGraphic(p,s){
 const y=75-32*s.dT/p.maxDeltaT,scale=130/((2.5*p.n*p.R+p.K)*p.maxDeltaT);
 const cylinder=(x,top,locked)=>'<rect x="'+x+'" y="31" width="104" height="100" rx="4" fill="#e2e8ef" stroke="#344658"/><rect x="'+(x+7)+'" y="'+(top+9)+'" width="90" height="'+(123-top-9)+'" fill="#d1ebfc"/><path d="M'+(x+7)+' 34V123H'+(x+97)+'V34" fill="none" stroke="#344658" stroke-width="2"/><rect data-comparison-piston="'+(locked?'A':'B')+'" x="'+(x+7)+'" y="'+top+'" width="90" height="9" fill="#8899aa" stroke="#344658"/><path d="M'+(x+52)+' '+top+'v-14" stroke="#344658" stroke-width="5"/>'+ (locked?'<path d="M'+(x+104)+' '+(top+4)+'h-18" stroke="#a64b21" stroke-width="4"/>':'')+'<path d="M'+(x+26)+' 119h12l8-5 8 5 8-5 8 5h8" fill="none" stroke="#a64b21" stroke-width="2"/>';
 const bar=(x,work)=>'<rect x="'+x+'" y="158" width="'+(s.U*scale)+'" height="12" fill="#216b99"/><rect x="'+(x+s.U*scale)+'" y="158" width="'+(s.container*scale)+'" height="12" fill="#a64b21"/>'+(work?'<rect x="'+(x+(s.U+s.container)*scale)+'" y="158" width="'+(s.work*scale)+'" height="12" fill="#448552"/>':'')+'<rect x="'+x+'" y="158" width="130" height="12" fill="none" stroke="#344658"/>';
 return '<svg viewBox="0 0 400 215" role="img" aria-label="固定ピストンと可動ピストンの温度上昇とエネルギー分配">'+cylinder(46,75,true)+cylinder(250,y,false)+bar(33,false)+bar(237,true)+'<g font-size="14" fill="#263746" text-anchor="middle" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round"><text x="98" y="20">A 固定</text><text x="302" y="20">B 可動</text><text x="98" y="147">'+f(s.PA/1000,1)+' kPa</text><text x="302" y="147">'+f(s.PB/1000,1)+' kPa</text><text x="98" y="188">'+f(s.QA)+' J</text><text x="302" y="188">'+f(s.QB)+' J</text><text x="69" y="210" fill="#216b99">気体内部</text><text x="201" y="210" fill="#a64b21">容器</text><text x="333" y="210" fill="#448552">仕事</text></g></svg>';
}
export function comparisonAnimation(a){
 const p=comparisonParams(a.params),s=comparisonState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="heat-capacity-comparison" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="定積と定圧の加熱比較"><h4>同じ温度上昇での比較</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-comparison-graphic>'+comparisonGraphic(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">温度上昇 (K) <input data-time type="range" min="0" max="'+p.maxDeltaT+'" step="0.01" value="0"></label><button type="button" data-comparison-ten>10 K</button></div><output data-state aria-live="off">'+esc(comparisonOutput(s))+'</output></section>';
}
