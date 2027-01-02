import {billiardAnimation,billiardParams} from '../physics/slope-billiards.mjs';
export default {kind:'slope-billiards',render:billiardAnimation,playerModule:'slope-billiards-player.mjs',playerExport:'attachBilliardPlayer',validate(p){billiardParams(p.animation.params);}};
