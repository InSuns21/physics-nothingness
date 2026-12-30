import {thm018Animation,thm018Params} from '../physics/thm-018.mjs';
export default {kind:'thm-018',render:thm018Animation,playerModule:'thm-018-player.mjs',playerExport:'attachThm018Player',validate(p){thm018Params(p.animation.params);}};
