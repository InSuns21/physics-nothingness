import {bridgeParams,bridgeAnimation} from '../physics/bridge-capacitor-load.mjs';
export default {kind:'bridge-capacitor-load',render:bridgeAnimation,playerModule:'bridge-capacitor-load-player.mjs',playerExport:'attachBridgeLoadPlayer',validate(p){bridgeParams(p.animation.params);}};
