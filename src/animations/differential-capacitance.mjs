import {differentialAnimation,differentialParams} from '../physics/differential-capacitance.mjs';
export default {kind:'differential-capacitance',render:differentialAnimation,playerModule:'differential-capacitance-player.mjs',playerExport:'attachDifferentialPlayer',validate(p){differentialParams(p.animation.params);}};
