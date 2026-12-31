import {params,animation} from '../physics/shm-110.mjs';
export default {kind:'shm-110',render:animation,playerModule:'shm-110-player.mjs',playerExport:'attachPlayer',validate(p){params(p.animation.params);}};
