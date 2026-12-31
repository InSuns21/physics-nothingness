import {returnAnimation,returnParams} from '../physics/projectile-return.mjs';
export default {kind:'projectile-return',render:returnAnimation,playerModule:'projectile-return-player.mjs',playerExport:'attachReturnPlayer',validate(p){returnParams(p.animation.params);}};
