import {ringAnimation,ringBands} from '../physics/cd-rings.mjs';
export default {kind:'cd-rings',render:ringAnimation,playerModule:'cd-rings-player.mjs',playerExport:'attachRingPlayer',validate(p){ringBands(p.animation.params,p.animation.params.initialZ);}};
