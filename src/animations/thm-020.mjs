import {thm020Animation,thm020Params} from '../physics/thm-020.mjs';
export default {kind:'thm-020',render:thm020Animation,playerModule:'thm-020-player.mjs',playerExport:'attachThm020Player',validate(p){thm020Params(p.animation.params);}};
