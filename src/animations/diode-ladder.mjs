import {ladderParams,ladderAnimation} from '../physics/diode-ladder.mjs';
export default {kind:'diode-ladder',render:ladderAnimation,playerModule:'diode-ladder-player.mjs',playerExport:'attachDiodeLadderPlayer',validate(p){ladderParams(p.animation.params);}};
