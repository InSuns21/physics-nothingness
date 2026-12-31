import {em040Animation,em040Params} from '../physics/em-040.mjs';
export default {kind:'em-040',render:em040Animation,playerModule:'em-040-player.mjs',playerExport:'attachEm040Player',validate(p){em040Params(p.animation.params);}};
