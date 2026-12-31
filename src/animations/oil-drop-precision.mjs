import {precisionAnimation,precisionParams} from '../physics/oil-drop-precision.mjs';
export default {kind:'oil-drop-precision',render:precisionAnimation,playerModule:'oil-drop-precision-player.mjs',playerExport:'attachPrecisionPlayer',validate(p){precisionParams(p.animation.params);}};
