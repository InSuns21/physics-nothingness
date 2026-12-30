import {bankedAnimation} from '../physics/banked-support.mjs';
import {bankedParams} from '../physics/banked-support.mjs';

export default {
  kind: 'banked-support',
  render: bankedAnimation,
  playerModule: 'banked-support-player.mjs',
  playerExport: 'attachBankedPlayer',
  validate(p){
    bankedParams(p.animation.params);
  },
};
