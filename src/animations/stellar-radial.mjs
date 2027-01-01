import {stellarAnimation,stellarParams} from '../physics/stellar-radial.mjs';
export default {kind:'stellar-radial',render:stellarAnimation,playerModule:'stellar-radial-player.mjs',playerExport:'attachStellarRadialPlayer',validate(p){stellarParams(p.animation.params);}};
