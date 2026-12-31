import {thm023Animation,thm023Params} from '../physics/thm-023.mjs';
export default {kind:'thm-023',render:thm023Animation,playerModule:'thm-023-player.mjs',playerExport:'attachThm023Player',validate(p){thm023Params(p.animation.params);}};
