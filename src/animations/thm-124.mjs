import {thm124Animation,thm124Params} from '../physics/thm-124.mjs';
export default {kind:'thm-124',render:thm124Animation,playerModule:'thm-124-player.mjs',playerExport:'attachThm124Player',validate(p){thm124Params(p.animation.params);}};
