import {atpAnimation,atpParams} from '../physics/atp-rotary-motor.mjs';
export default {kind:'atp-rotary-motor',render:atpAnimation,playerModule:'atp-rotary-motor-player.mjs',playerExport:'attachAtpPlayer',validate(p){atpParams(p.animation.params);}};
