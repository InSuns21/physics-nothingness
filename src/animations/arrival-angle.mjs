import {angleParams,angleAnimation} from '../physics/arrival-angle.mjs';
export default {kind:'arrival-angle',render:angleAnimation,playerModule:'arrival-angle-player.mjs',playerExport:'attachAnglePlayer',validate(p){angleParams(p.animation.params);}};
