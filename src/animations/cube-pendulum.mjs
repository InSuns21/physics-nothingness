import {cubeAnimation,cubeParams} from '../physics/cube-pendulum.mjs';
export default {kind:'cube-pendulum',render:cubeAnimation,playerModule:'cube-pendulum-player.mjs',playerExport:'attachCubePendulum',validate(p){cubeParams(p.animation.params);}};
