import {em047Animation,em047Params} from '../physics/em-047.mjs';
export default {kind:'em-047',render:em047Animation,playerModule:'em-047-player.mjs',playerExport:'attachEm047Player',validate(p){em047Params(p.animation.params);}};
