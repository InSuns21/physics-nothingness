import {thm024Animation,thm024Params} from '../physics/thm-024.mjs';
export default {kind:'thm-024',render:thm024Animation,playerModule:'thm-024-player.mjs',playerExport:'attachThm024Player',validate(p){thm024Params(p.animation.params);}};
