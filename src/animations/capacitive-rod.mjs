import {rodAnimation,rodParams} from '../physics/capacitive-rod.mjs';
export default {kind:'capacitive-rod',render:rodAnimation,playerModule:'capacitive-rod-player.mjs',playerExport:'attachRodPlayer',validate(p){rodParams(p.animation.params);}};
