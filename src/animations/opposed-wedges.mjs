import {wedgeAnimation,wedgeParams} from '../physics/opposed-wedges.mjs';
export default {kind:'opposed-wedges',render:wedgeAnimation,playerModule:'opposed-wedges-player.mjs',playerExport:'attachWedgePlayer',validate(p){wedgeParams(p.animation.params);}};
