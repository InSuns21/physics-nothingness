import {swingAnimation,swingParams} from '../physics/em-267.mjs';
export default {kind:'em-267-swing',render:swingAnimation,playerModule:'em-267-player.mjs',playerExport:'attachSwingPlayer',validate(p){swingParams(p.animation.params);}};
