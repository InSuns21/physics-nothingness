import {capillaryAnimation,capillaryParams} from '../physics/capillary-rise.mjs';
export default {kind:'capillary-rise',render:capillaryAnimation,playerModule:'capillary-rise-player.mjs',playerExport:'attachCapillaryPlayer',validate(p){capillaryParams(p.animation.params);}};
