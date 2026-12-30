import {differentialParams,differentialAnimation} from '../physics/em-037.mjs';
export default {kind:'em-037',render:differentialAnimation,playerModule:'em-037-player.mjs',playerExport:'attachDifferentialPlayer',validate(p){differentialParams(p.animation.params);}};
