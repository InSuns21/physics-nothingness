import {manyRodsAnimation,manyRodsParams} from '../physics/em-264-many-rods.mjs';
export default {kind:'em-264-many-rods',render:manyRodsAnimation,playerModule:'em-264-many-rods-player.mjs',playerExport:'attachManyRodsPlayer',validate(p){manyRodsParams(p.animation.params);}};
