import {slopeAnimation,slopeParams} from '../physics/em-268.mjs';
export default {kind:'em-268-slope',render:slopeAnimation,playerModule:'em-268-player.mjs',playerExport:'attachSlopePlayer',validate(p){slopeParams(p.animation.params);}};
