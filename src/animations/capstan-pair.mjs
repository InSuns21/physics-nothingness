import {capstanAnimation,capstanParams} from '../physics/capstan-pair.mjs';
export default {kind:'capstan-pair',render:capstanAnimation,playerModule:'capstan-pair-player.mjs',playerExport:'attachCapstanPlayer',validate(p){capstanParams(p.animation.params);}};
