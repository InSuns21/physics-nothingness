import {em036Animation,em036Params} from '../physics/em-036.mjs';
export default {kind:'em-036',render:em036Animation,playerModule:'em-036-player.mjs',playerExport:'attachEm036Player',validate(p){em036Params(p.animation.params);}};
