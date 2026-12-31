import {rotorParams,rotorAnimation} from '../physics/em-050.mjs';
export default {kind:'em-050',render:rotorAnimation,playerModule:'em-050-player.mjs',playerExport:'attachRotorPlayer',validate(p){rotorParams(p.animation.params);}};
