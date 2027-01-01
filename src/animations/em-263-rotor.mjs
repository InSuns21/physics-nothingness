import {rotorAnimation,rotorParams} from '../physics/em-263-rotor.mjs';
export default {kind:'em-263-rotor',render:rotorAnimation,playerModule:'em-263-rotor-player.mjs',playerExport:'attachRotorPlayer',validate(p){rotorParams(p.animation.params);}};
