import {params,animation} from '../physics/thm-125.mjs';
export default {kind:'thm-125',render:animation,playerModule:'thm-125-player.mjs',playerExport:'attachThm125Player',validate(p){params(p.animation.params);}};
