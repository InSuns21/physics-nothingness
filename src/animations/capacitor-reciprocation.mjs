import {reciprocationAnimation,reciprocationParams} from '../physics/capacitor-reciprocation.mjs';
export default {kind:'capacitor-reciprocation',render:reciprocationAnimation,playerModule:'capacitor-reciprocation-player.mjs',playerExport:'attachReciprocationPlayer',validate(p){reciprocationParams(p.animation.params);}};
