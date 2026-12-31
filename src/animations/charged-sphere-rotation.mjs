import {sphereAnimation,sphereParams} from '../physics/charged-sphere-rotation.mjs';
export default {kind:'charged-sphere-rotation',render:sphereAnimation,playerModule:'charged-sphere-rotation-player.mjs',playerExport:'attachSpherePlayer',validate(p){sphereParams(p.animation.params);}};
