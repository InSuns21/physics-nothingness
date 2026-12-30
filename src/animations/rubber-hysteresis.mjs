import {rubberAnimation,rubberParams} from '../physics/rubber-hysteresis.mjs';
export default {kind:'rubber-hysteresis',render:rubberAnimation,playerModule:'rubber-hysteresis-player.mjs',playerExport:'attachRubberPlayer',validate(p){rubberParams(p.animation.params);}};
