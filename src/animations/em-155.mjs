import {coilParams,coilAnimation} from '../physics/em-155.mjs';
export default {kind:'em-155',render:coilAnimation,playerModule:'em-155-player.mjs',playerExport:'attachCoilPlayer',validate(p){coilParams(p.animation.params);}};
