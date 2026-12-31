import {rotorParams,rotorAnimation} from '../physics/mec-282.mjs';
export default {kind:'mec-282',render:rotorAnimation,playerModule:'mec-282-player.mjs',playerExport:'attachRotorPlayer',validate(p){rotorParams(p.animation.params);}};
