import {bridgeParams,bridgeAnimation} from '../physics/em-042.mjs';
export default {kind:'em-042',render:bridgeAnimation,playerModule:'em-042-player.mjs',playerExport:'attachBridgePlayer',validate(p){bridgeParams(p.animation.params);}};
