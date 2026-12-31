import {pumpParams,pumpAnimation} from '../physics/piston-charge-pump.mjs';
export default {kind:'piston-charge-pump',render:pumpAnimation,playerModule:'piston-charge-pump-player.mjs',playerExport:'attachPistonChargePumpPlayer',validate(p){pumpParams(p.animation.params);}};
