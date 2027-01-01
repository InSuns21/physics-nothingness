import {springAnimation,springParams} from '../physics/spring-particle-analysis.mjs';
export default {kind:'spring-particle-analysis',render:springAnimation,playerModule:'spring-particle-analysis-player.mjs',playerExport:'attachSpringParticlePlayer',validate(p){springParams(p.animation.params);}};
