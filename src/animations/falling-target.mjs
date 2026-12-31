import {fallingTargetAnimation,fallingTargetParams} from '../physics/falling-target.mjs';
export default {kind:'falling-target',render:fallingTargetAnimation,playerModule:'falling-target-player.mjs',playerExport:'attachFallingTargetPlayer',validate(p){fallingTargetParams(p.animation.params);}};
