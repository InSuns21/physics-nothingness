import {syncAnimation,syncParams} from '../physics/cycloid-sync.mjs';
export default {kind:'cycloid-sync',render:syncAnimation,playerModule:'cycloid-sync-player.mjs',playerExport:'attachCycloidPlayer',validate(p){const a=p.animation.params;for(const mode of ['sync','same'])for(const s of a.s2Choices)syncParams(a,mode,s);}};
