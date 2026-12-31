import {loopParams,loopAnimation} from '../physics/em-045.mjs';
export default {kind:'em-045',render:loopAnimation,playerModule:'em-045-player.mjs',playerExport:'attachLoopPlayer',validate(p){loopParams(p.animation.params);}};
