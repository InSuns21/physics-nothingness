import {rubberAnimation,rubberParams} from '../physics/rubber-carnot.mjs';
export default {kind:'rubber-carnot',render:rubberAnimation,playerModule:'rubber-carnot-player.mjs',playerExport:'attachRubberPlayer',validate(p){rubberParams(p.animation.params);}};
