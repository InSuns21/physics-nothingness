import {neonAnimation,neonParams} from '../physics/em-161.mjs';
export default {kind:'em-161-neon',render:neonAnimation,playerModule:'em-161-player.mjs',playerExport:'attachNeonPlayer',validate(p){neonParams(p.animation.params);}};
