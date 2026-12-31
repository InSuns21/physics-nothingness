import {wedgeAnimation,wedgeParams} from '../physics/mec-583.mjs';
export default {kind:'mec-583',render:wedgeAnimation,playerModule:'mec-583-player.mjs',playerExport:'attachWedgePlayer',validate(p){wedgeParams(p.animation.params);}};
