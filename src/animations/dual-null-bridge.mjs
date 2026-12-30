import {bridgeAnimation} from '../physics/dual-null-bridge.mjs';
import {bridgeParams} from '../physics/dual-null-bridge.mjs';

export default {
  kind: 'dual-null-bridge',
  render: bridgeAnimation,
  playerModule: 'dual-null-bridge-player.mjs',
  playerExport: 'attachBridgePlayer',
  validate(p){
    bridgeParams(p.animation.params);
  },
};
