import {coupledParams,coupledAnimation} from '../physics/em-035.mjs';
export default {kind:'em-035',render:coupledAnimation,playerModule:'em-035-player.mjs',playerExport:'attachCoupledPlayer',validate(p){coupledParams(p.animation.params);}};
