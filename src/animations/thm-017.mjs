import {thm017Animation,thm017Params} from '../physics/thm-017.mjs';
export default {kind:'thm-017',render:thm017Animation,playerModule:'thm-017-player.mjs',playerExport:'attachThm017Player',validate(p){thm017Params(p.animation.params);}};
