import {meterAnimation,meterParams} from '../physics/meter-burden.mjs';
export default {kind:'meter-burden',render:meterAnimation,playerModule:'meter-burden-player.mjs',playerExport:'attachMeterPlayer',validate(p){meterParams(p.animation.params);}};
