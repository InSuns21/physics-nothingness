import {electronAnimation,electronParams} from '../physics/electron-crystal-refraction.mjs';
export default {kind:'electron-crystal-refraction',render:electronAnimation,playerModule:'electron-crystal-refraction-player.mjs',playerExport:'attachElectronCrystalPlayer',validate(p){electronParams(p.animation.params);}};
