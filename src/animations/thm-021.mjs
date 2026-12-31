import {thm021Animation,thm021Params} from '../physics/thm-021.mjs';
export default {kind:'thm-021',render:thm021Animation,playerModule:'thm-021-player.mjs',playerExport:'attachThm021Player',validate(p){thm021Params(p.animation.params);}};
