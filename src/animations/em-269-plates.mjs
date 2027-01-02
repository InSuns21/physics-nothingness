import {plateParams,plateAnimation} from '../physics/em-269.mjs';
export default {kind:'em-269-plates',render:plateAnimation,playerModule:'em-269-player.mjs',playerExport:'attachPlatePlayer',validate(p){plateParams(p.animation.params);}};
