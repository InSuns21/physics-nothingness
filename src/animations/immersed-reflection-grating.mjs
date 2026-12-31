import {immersedAnimation,immersedParams} from '../physics/immersed-reflection-grating.mjs';
export default {kind:'immersed-reflection-grating',render:immersedAnimation,playerModule:'immersed-grating-player.mjs',playerExport:'attachImmersedGratingPlayer',validate(p){immersedParams(p.animation.params);}};
