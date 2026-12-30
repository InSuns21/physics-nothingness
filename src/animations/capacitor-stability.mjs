import {stabilityAnimation,stabilityParams} from '../physics/capacitor-stability.mjs';
export default {kind:'capacitor-stability',render:stabilityAnimation,playerModule:'capacitor-stability-player.mjs',playerExport:'attachStabilityPlayer',validate(p){stabilityParams(p.animation.params);}};
