import {blockAnimation,blockParams} from '../physics/block-friction.mjs';
export default {kind:'block-friction',render:blockAnimation,playerModule:'block-friction-player.mjs',playerExport:'attachBlockFriction',validate(p){blockParams(p.animation.params);}};
