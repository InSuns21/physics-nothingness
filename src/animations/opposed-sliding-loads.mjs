import {opposedAnimation,opposedParams} from '../physics/opposed-sliding-loads.mjs';
export default {kind:'opposed-sliding-loads',render:opposedAnimation,playerModule:'opposed-sliding-loads-player.mjs',playerExport:'attachOpposedPlayer',validate(p){opposedParams(p.animation.params);}};
