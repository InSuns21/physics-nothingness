import {motorAnimation,motorParams} from '../physics/motor-generator-load.mjs';
export default {kind:'motor-generator-load',render:motorAnimation,playerModule:'motor-generator-load-player.mjs',playerExport:'attachMotorPlayer',validate(p){motorParams(p.animation.params);}};
