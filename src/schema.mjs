import assert from 'node:assert/strict';
export const categories={MEC:'力学',SHM:'単振動',THM:'熱力学',WAV:'波動',OPT:'光学',EM:'電磁気学',ATM:'原子物理',MIX:'横断'};
export const formulaCategories={...categories,MATH:'数学・近似'};
export const tags='運動方程式、力のつり合い、摩擦、拘束条件、相対運動、保存則、運動量、重心、衝突、円運動、剛体、万有引力、浮力、流体、変質量系、単振動、連成振動、共振、減衰、断熱、熱機関、気体分子運動論、定常波、ドップラー、干渉、回折、屈折、レンズ、電場、電位、コンデンサー、直流回路、交流回路、磁場、電磁誘導、荷電粒子、加速器、光電効果、物質波、放射性崩壊、微積分、近似、全微分、場合分け、グラフ、数値計算、誤差'.split('、');
export const difficultyLabels={D1:'基礎',D2:'標準',D3:'難関',D4:'最難関'};
export const levels={'high-school':'高校標準','guided':'入試誘導','advanced':'発展'};
export const cardTypes={equation:'公式名・現象 → 式',condition:'式 → 条件',meaning:'式 → 意味',phenomenon:'現象 → 法則',graph:'グラフ → 法則'};
const formats=['numerical','graph','qualitative'];
const nonempty=x=>typeof x==='string'&&x.trim().length>0;
const unique=a=>Array.isArray(a)&&new Set(a).size===a.length;
// A structural guard, not Japanese morphological analysis: review must confirm a genuine action.
export function isProblemTitle(title){
  return typeof title==='string'&&title===title.trim()&&/^[^<>\r\n]+(?:[うくぐすつぬぶむる]|ない)(?:おじさん|おばさん)$/u.test(title)&&!/[\r\n]/u.test(title);
}
export function validate(problems,formulas){
  assert.ok(Array.isArray(problems)&&Array.isArray(formulas));
  assert.ok(unique(problems.map(p=>p.id)),'duplicate problem ID');
  assert.ok(unique(formulas.map(f=>f.id)),'duplicate formula ID');
  const pids=new Set(problems.map(p=>p.id)),fids=new Set(formulas.map(f=>f.id));
  for(const p of problems){
    const msg=p.id+': ';
    assert.match(p.id,/^(?:[A-Z]+-\d{3}|EX-[A-Z0-9-]+)$/);
    assert.ok(['normal','extra'].includes(p.track)&&['formal','fixture'].includes(p.status),msg+'track/status');
    assert.ok(Object.hasOwn(categories,p.category)&&Object.hasOwn(difficultyLabels,p.difficulty),msg+'category/difficulty');
    assert.ok(Number.isFinite(p.estimatedMinutes)&&p.estimatedMinutes>0,msg+'time');
    if(p.track==='normal') {assert.equal(p.mathLevel,'high-school',msg+'normal scope');assert.ok(p.id.startsWith(p.category+'-'),msg+'ID prefix');}
    for(const k of ['title','problem','rightsReview','verification','numericalResult'])assert.ok(nonempty(p[k]),msg+k);
    assert.ok(isProblemTitle(p.title),msg+'title must end with an action verb + おじさん or おばさん: '+p.title);
    for(const k of ['prerequisites','assumptions'])assert.ok(Array.isArray(p[k])&&p[k].every(nonempty),msg+k);
    assert.ok(unique(p.tags)&&p.tags.every(t=>tags.includes(t)),msg+'tags');
    assert.ok(unique(p.formulaIds)&&p.formulaIds.every(id=>fids.has(id)),msg+'formula links');
    assert.ok(p.diagram&&(['shm-gates','immersed-cart','resistor-contacts'].includes(p.diagram.kind)||nonempty(p.diagram.svg))&&nonempty(p.diagram.caption),msg+'diagram');
    assert.ok(Array.isArray(p.questions)&&p.questions.length>0&&Array.isArray(p.solution)&&p.solution.length===p.questions.length,msg+'questions/answers');
    p.questions.forEach((q,i)=>{assert.equal(q.id,i+1,msg+'question number');assert.equal(p.solution[i].id,q.id,msg+'answer number');assert.ok(nonempty(q.html)&&nonempty(p.solution[i].html),msg+'question text');});
    assert.ok(unique(p.questionFormats)&&p.questionFormats.every(f=>formats.includes(f)),msg+'formats');
    assert.deepEqual(Object.keys(p.formatEvidence).sort(),[...p.questionFormats].sort(),msg+'format evidence keys');
    for(const ns of Object.values(p.formatEvidence))assert.ok(unique(ns)&&ns.length>0&&ns.every(n=>p.questions.some(q=>q.id===n)),msg+'format evidence questions');
    if(!p.questionFormats.includes('numerical'))assert.ok(nonempty(p.numericalExceptionReason),msg+'numerical exception');
    assert.ok(p.column&&['おじさん','おばさん'].includes(p.column.person)&&nonempty(p.column.html),msg+'column');
    assert.ok(p.title.endsWith(p.column.person),msg+'title/column person mismatch: '+p.title+' / '+p.column.person);
    if(p.animation?.kind==='rotating-spring')assert.ok(p.questions.some(q=>q.id===p.animation.afterQuestion)&&nonempty(p.animation.learningGoal),msg+'animation');
    else if(p.animation?.kind==='plate-release')assert.ok(p.questions.some(q=>q.id===p.animation.afterQuestion)&&nonempty(p.animation.learningGoal),msg+'animation');
    else
    assert.ok(p.animation&&(['hemisphere-release','mass-loading','two-string-circle','accelerating-pendulum','incline-spring','radial-pull','weigh-immersion','incline-scale','eddy-tube','rope-over-edge','helical-friction','free-wedge','slack-cords','massive-spring','orthogonal-wall','movable-pulley','circular-wave-interference','cyclotron-count','point-charge-equilibrium','parallel-wire-field','wind-pulse-transit','accelerating-pulse-source','doppler-pass','oscillating-receiver','dc-load-line','phase-sensor-wave','dual-null-bridge','cell-array','resistor-tree','concentric-flux','wedge-support','transformer-transmission','floating-plate','mutual-induction','inclined-projectile','field-cycle-impulse','compton-scattering','oil-drop','banked-support','series-impulse','spring-drop','pendulum-release','shm-gates','immersed-cart','resistor-contacts','vapor-transfer','reflection-beat','doppler-pipe','thermal-compression','polarizer-angle','settling-drag','sliding-load','turntable-friction','beta-threshold','two-body-decay','photon-recoil','elastic-recoil','photon-arrival','mixed-decay','bragg-reflection','closed-pipe-modes','string-modes','electron-em-ratio','helical-particle','hydrogen-cascade','two-rod-induction','gravity-gradient','cone-motion','water-cart','apparent-depth','layered-refraction','water-wave-fronts','crossed-plane-waves','disk-balance','katankoton','electron-diffraction','fringe-imaging','electric-reversal','circular-flux','flux-loop','sector-flux','em-002-charge','mirror-fringes','capacitor-overlap','dielectric-configurations','xray-spectrum','photoelectron-filter','prism-deviation' ,'two-gas-piston','rectifier-wave' ,'accelerating-float','latitude-plumb','hall-plate','rainbow-ray','wedge-fringes','grating-screen','radiation-pressure','rlc-half-power','newton-rings','balance-calibration','slit-masks','orbit-shift','defocus-circle','two-lens','coil-transit','stepped-float','inverted-vessel','concave-mirror','single-slit','string-packets','lc-partition','photo-charge','gas-spring','mean-free-path','atmosphere-layers','gas-mixture','selective-membrane','rectangular-cycle','vt-triangle-cycle','load-power','rod-wall-limit','bent-rod','spring-magnetic-damping','thermo-optic-fringes','thermal-resonance','bounce-timing','gravity-tunnel','staircase-projectile','two-ball-rebound','ice-calorimetry','hot-air-support','circuit-calorimetry','heat-loss-calorimetry','charged-slab','heat-capacity-comparison','connected-vessels','kundt-tube','dual-source-pressure','shm-coincidence','binary-star-orbit'].includes(p.animation.kind)?(p.questions.some(q=>q.id===p.animation.afterQuestion)&&nonempty(p.animation.learningGoal)):nonempty(p.animation.omissionReason)&&nonempty(p.animation.staticAlternative)),msg+'animation');
    assert.ok(Array.isArray(p.sources)&&p.sources.length>0&&p.sources.every(s=>nonempty(s.title)&&/^https?:\/\//.test(s.url)&&nonempty(s.scope)),msg+'sources');
    if(p.lecture)assert.ok(nonempty(p.lecture.title)&&nonempty(p.lecture.html),msg+'lecture');
  }
  for(const f of formulas){
    assert.ok(/^[A-Z][A-Z0-9-]+$/.test(f.id)&&Object.hasOwn(formulaCategories,f.category)&&Object.hasOwn(levels,f.level),f.id+' metadata');
    for(const key of ['title','equation','meaning','conditions','derivation','example','misuse'])assert.ok(nonempty(f[key]),f.id+' '+key);
    assert.ok(Array.isArray(f.units)&&f.units.length>0&&f.units.every(row=>row&&['symbol','meaning','unit'].every(key=>nonempty(row[key])))&&unique(f.units.map(row=>row.symbol)),f.id+' symbol table');
    assert.ok((Array.isArray(f.figures)&&f.figures.length>0&&f.figures.every(d=>['meaning','derivation','example'].includes(d.place)&&nonempty(d.caption)&&nonempty(d.svg)&&d.svg.startsWith('<svg ')&&d.svg.endsWith('</svg>'))&&!f.figureOmissionReason)||(!f.figures&&nonempty(f.figureOmissionReason)),f.id+' figure or omission');
    assert.ok(unique(f.relatedProblemIds)&&f.relatedProblemIds.every(id=>pids.has(id)),f.id+' related problem');
    for(const id of f.relatedProblemIds)assert.ok(problems.find(p=>p.id===id).formulaIds.includes(f.id),f.id+' reciprocal link');
    assert.ok(Array.isArray(f.cards)&&f.cards.length>=2&&unique(f.cards.map(c=>c.type))&&f.cards.every(c=>Object.hasOwn(cardTypes,c.type)&&nonempty(c.prompt)),f.id+' cards');
    assert.ok(f.cards.every(c=>c.type==='equation'||nonempty(c.answer)),f.id+' direct card answer');
    assert.ok(f.cards.some(c=>c.type==='equation')&&f.cards.some(c=>['condition','meaning'].includes(c.type)),f.id+' card coverage');
  }
  for(const p of problems)for(const id of p.formulaIds)assert.ok(formulas.find(f=>f.id===id).relatedProblemIds.includes(p.id),p.id+' reciprocal formula link');
}
export function formatStats(problems){
  const normal=problems.filter(p=>p.track==='normal'&&p.status==='formal'),total=normal.length;
  return {total,...Object.fromEntries(formats.map(f=>{const count=normal.filter(p=>p.questionFormats.includes(f)).length;return [f,{count,percent:total?100*count/total:0}]}))};
}
