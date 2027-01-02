import {bathAnimation,bathParams} from '../physics/bath-float.mjs';
export default {kind:'bath-float',render:bathAnimation,playerModule:'bath-float-player.mjs',playerExport:'attachBathPlayer',validate(p){bathParams(p.animation.params);}};
