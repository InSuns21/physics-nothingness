import {animation,params} from '../physics/em-370.mjs';
export default {kind:'em-370-diode-slope',render:animation,playerModule:'em-370-player.mjs',playerExport:'attachDiodeSlopePlayer',validate(p){params(p.animation.params);}};
