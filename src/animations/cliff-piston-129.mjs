import {pistonParams,pistonAnimation} from '../physics/cliff-piston-129.mjs';
export default {kind:'cliff-piston-129',render:pistonAnimation,playerModule:'cliff-piston-129-player.mjs',playerExport:'attachCliffPiston129',validate(p){pistonParams(p.animation.params);}};
