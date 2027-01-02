import {rotorAnimation,rotorParams} from '../physics/rotor-pendulum.mjs';
export default {kind:'rotor-pendulum',render:rotorAnimation,playerModule:'rotor-pendulum-player.mjs',playerExport:'attachRotorPlayer',validate(p){rotorParams(p.animation.params);}};
