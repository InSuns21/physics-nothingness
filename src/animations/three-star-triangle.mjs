import {triangleAnimation,triangleParams} from '../physics/three-star-triangle.mjs';
export default {kind:'three-star-triangle',render:triangleAnimation,playerModule:'three-star-triangle-player.mjs',playerExport:'attachTrianglePlayer',validate(p){triangleParams(p.animation.params);}};
