import {thm022Animation,thm022Params} from '../physics/thm-022.mjs';
export default {kind:'thm-022',render:thm022Animation,playerModule:'thm-022-player.mjs',playerExport:'attachThm022Player',validate(p){thm022Params(p.animation.params);}};
