import {categories,tags,retiredTags,difficultyLabels} from './schema.mjs';

// The visible taxonomy is independent of problem IDs, filenames and insertion order.
// Each controlled tag has exactly one display group; unknown future tags remain visible.
const tagGroups=[
  ['力学','力のつり合い、運動方程式、摩擦、拘束条件、相対運動、保存則、運動量、衝突、重心、剛体、円運動、万有引力、浮力、流体、変質量系'],
  ['単振動','単振動、連成振動、減衰、共振'],
  ['熱力学','気体分子運動論、断熱、熱機関'],
  ['波動','定常波、ドップラー'],
  ['光学・波動共通','屈折、レンズ、干渉、回折'],
  ['電磁気学','電場、電位、コンデンサー、直流回路、磁場、荷電粒子、電磁誘導、交流回路、加速器'],
  ['原子物理','光電効果、物質波、放射性崩壊'],
  ['横断・数学','グラフ、場合分け、近似、微積分、全微分、誤差']
].map(([label,values])=>({label,tags:values.split('、')}));
export function groupedTags(values){
  const remaining=new Set(values.filter(t=>!retiredTags.includes(t))), result=[];
  for(const group of tagGroups){
    const present=group.tags.filter(t=>remaining.delete(t));
    if(present.length)result.push({label:group.label,tags:present});
  }
  if(remaining.size)result.push({label:'その他',tags:[...remaining].sort((a,b)=>a.localeCompare(b,'ja'))});
  return result;
}
export const orderedTags=values=>groupedTags(values).flatMap(g=>g.tags);

// A problem can use foundational formulas from earlier units. Assign it to the
// latest matching substantive unit in its own category, not its first tag or ID.
// Cross-cutting tags (e.g. approximation) and formulas from other fields do not
// determine the primary unit. Unclassified items follow classified units.
const unit=(tagList,formulaPattern)=>({tags:tagList?tagList.split('、'):[],pattern:formulaPattern});
const units={
  MEC:[
    unit('力のつり合い、運動方程式、摩擦、拘束条件、相対運動',/^MEC-(?:HOOKE|RELATIVE|ACCEL|PROJECTILE|NEWTON|FRICTION)-/),
    unit('保存則',/^MEC-(?:WORK|ENERGY|POTENTIAL|POWER)-/),
    unit('運動量、衝突',/^MEC-(?:IMPULSE|MOMENTUM|RESTITUTION)-/),
    unit('重心、剛体',/^MEC-(?:MOMENT|COM)-/),
    unit('円運動',/^MEC-(?:CIRCULAR|INERTIAL)-/),
    unit('万有引力',/^MEC-(?:GRAVITY|ORBIT|ESCAPE|KEPLER)-/),
    unit('浮力、流体',/^MEC-(?:PRESSURE|BUOYANCY)-/),
    unit('変質量系',/^MEC-VARIABLE-MASS-/)
  ],
  SHM:[
    unit('単振動',/^SHM-(?:PERIOD|TIME|ENERGY|RESTORING|INITIAL|PENDULUM|SPRINGS)-/),
    unit('連成振動',/^SHM-(?:COUPLED)-/),
    unit('減衰、共振',/^SHM-(?:DAMPED|DRIVEN)-/)
  ],
  THM:[
    unit('',/^THM-(?:TEMP|HEAT|LATENT|BALANCE|GAS)-/),
    unit('気体分子運動論',/^THM-(?:KINETIC|INTERNAL)-/),
    unit('',/^THM-(?:WORK|FIRST|CVCP|ISOCHORIC|ISOBARIC|ISOTHERMAL)-/),
    unit('断熱',/^THM-ADIABATIC-/),
    unit('熱機関',/^THM-(?:CYCLE|ENGINE)-/)
  ],
  WAV:[
    unit('',/^WAV-(?:BASIC|SIN|SOUND)-/),
    unit('干渉、回折、屈折',/^WAV-(?:PHASE|SUPER|INTERF|REFLECT|BEAT)-/),
    unit('定常波',/^WAV-(?:STANDING|STRING|PIPE)-/),
    unit('ドップラー',/^WAV-DOPPLER-/)
  ],
  OPT:[
    unit('屈折',/^OPT-(?:SPEED|REFLECT|SNELL|TIR|DEPTH)-/),
    unit('レンズ',/^OPT-(?:LENS|MIRROR)-/),
    unit('干渉',/^OPT-(?:YOUNG|FILM|WEDGE|NEWTON)-/),
    unit('回折',/^OPT-(?:GRATING|SLIT)-/),
    unit('',/^OPT-POLARIZATION-/)
  ],
  EM:[
    unit('電場、電位',/^EM-(?:COULOMB|FIELD|POTENTIAL|UNIFORM)-/),
    unit('コンデンサー',/^EM-CAP(?:ACITANCE)?-/),
    unit('直流回路',/^EM-(?:CURRENT|OHM|RES|POWER|BATTERY|KIRCHHOFF)-/),
    unit('磁場、荷電粒子',/^EM-(?:MAG|LORENTZ)-/),
    unit('電磁誘導',/^EM-(?:FLUX|FARADAY|MOTIONAL|SELF|INDUCTOR|MUTUAL)-/),
    unit('交流回路',/^EM-(?:AC|REACTANCE|RLC|TRANSFORMER|LC)-/),
    unit('加速器',/^EM-ACCEL-/)
  ],
  ATM:[
    unit('光電効果',/^ATM-(?:PHOTON|ACCEL|PHOTO|COMPTON)-/),
    unit('物質波',/^ATM-(?:DEBROGLIE|XRAY|BRAGG)-/),
    unit('',/^ATM-LEVEL-/),
    unit('放射性崩壊',/^ATM-(?:DECAY|BINDING|REACTION)-/)
  ]
};
export function unitRank(problem){
  const group=units[problem.category]??[];
  for(let i=group.length-1;i>=0;i--){
    const u=group[i];
    if((problem.tags??[]).some(t=>u.tags.includes(t))||(problem.formulaIds??[]).some(id=>u.pattern.test(id)))return i;
  }
  return group.length;
}
const categoryOrder=Object.keys(categories),difficultyOrder=Object.keys(difficultyLabels);
const rank=(order,key)=>{const n=order.indexOf(key);return n<0?order.length:n;};
const compareId=(a,b)=>a.id.localeCompare(b.id,'en',{numeric:true});
export const extraCourses={CLASSICAL:'古典力学',ENG:'機械工学',FLUID:'流体力学',CTRL:'制御工学',THERMO:'工業熱力学',MAT:'材料工学',OTHER:'その他'};
export function extraCourse(p){
  if(/^EX-\d+$/.test(p.id))return 'CLASSICAL';
  const key=p.id.split('-')[1];
  return Object.hasOwn(extraCourses,key)?key:'OTHER';
}
export function orderProblems(problems,{extra=false}={}){
  const courses=Object.keys(extraCourses);
  return [...problems].sort((a,b)=>extra
    ?rank(courses,extraCourse(a))-rank(courses,extraCourse(b))||compareId(a,b)
    :rank(categoryOrder,a.category)-rank(categoryOrder,b.category)||unitRank(a)-unitRank(b)||rank(difficultyOrder,a.difficulty)-rank(difficultyOrder,b.difficulty)||compareId(a,b));
}
export const controlledTagOrder=()=>orderedTags(tags);
