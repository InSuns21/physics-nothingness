import {ionAnimation,ionParams} from '../physics/ion-return.mjs';
export default {kind:'ion-return',render:ionAnimation,playerModule:'ion-return-player.mjs',playerExport:'attachIonReturnPlayer',validate(p){ionParams(p.animation.params);}};
