import {quadAnimation,quadParams} from '../physics/em-369.mjs';
export default {kind:'em-369-quadrupole',render:quadAnimation,playerModule:'em-369-player.mjs',playerExport:'attachQuadPlayer',validate(p){quadParams(p.animation.params);}};
