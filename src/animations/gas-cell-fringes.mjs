import {gasAnimation,gasParams} from '../physics/gas-cell-fringes.mjs';
export default {kind:'gas-cell-fringes',render:gasAnimation,playerModule:'gas-cell-fringes-player.mjs',playerExport:'attachGasCellPlayer',validate(p){gasParams(p.animation.params);}};
