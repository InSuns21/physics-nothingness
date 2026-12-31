import {dielectricParams,dielectricAnimation} from '../physics/em-156.mjs';
export default {kind:'em-156',render:dielectricAnimation,playerModule:'em-156-player.mjs',playerExport:'attachDielectricPlayer',validate(p){dielectricParams(p.animation.params);}};
