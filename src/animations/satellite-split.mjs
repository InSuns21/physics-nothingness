import {splitAnimation,splitParams} from '../physics/satellite-split.mjs';
export default {kind:'satellite-split',render:splitAnimation,playerModule:'satellite-split-player.mjs',playerExport:'attachSplitPlayer',validate(p){splitParams(p.animation.params);}};
