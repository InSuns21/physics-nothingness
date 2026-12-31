import {pinParams,pinAnimation} from '../physics/mec-281.mjs';
export default {kind:'mec-281',render:pinAnimation,playerModule:'mec-281-player.mjs',playerExport:'attachPinPlayer',validate(p){pinParams(p.animation.params);}};
