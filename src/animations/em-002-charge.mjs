import {chargeAnimation} from '../physics/em-002.mjs';
import {chargeParams} from '../physics/em-002.mjs';

export default {
  kind: 'em-002-charge',
  render: chargeAnimation,
  playerModule: 'em-002-player.mjs',
  playerExport: 'attachChargePlayer',
  validate(p){
    chargeParams(p.animation.params);
  },
};
