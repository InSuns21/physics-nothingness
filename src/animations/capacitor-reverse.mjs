import {reverseAnimation,reverseParams} from '../physics/capacitor-reverse.mjs';
export default {kind:'capacitor-reverse',render:reverseAnimation,playerModule:'capacitor-reverse-player.mjs',playerExport:'attachReversePlayer',validate(p){const a=p.animation.params;for(const r of a.ratios)for(const stage of [1,2])reverseParams(a,r,stage);}};
