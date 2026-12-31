import {cylinderImageAnimation,cylinderImageParams} from '../physics/liquid-cylinder-image.mjs';
export default {kind:'liquid-cylinder-image',render:cylinderImageAnimation,playerModule:'liquid-cylinder-image-player.mjs',playerExport:'attachCylinderImagePlayer',validate(p){cylinderImageParams(p.animation.params);}};
