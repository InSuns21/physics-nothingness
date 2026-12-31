import {diamondAnimation,diamondParams} from '../physics/diamond-capacitor.mjs';
export default {kind:'diamond-capacitor',render:diamondAnimation,playerModule:'diamond-capacitor-player.mjs',playerExport:'attachDiamondPlayer',validate(p){diamondParams(p.animation.params);}};
