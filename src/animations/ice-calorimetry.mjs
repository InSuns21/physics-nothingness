import {iceAnimation} from '../physics/ice-calorimetry.mjs';
import {iceParams} from '../physics/ice-calorimetry.mjs';

export default {
  kind: 'ice-calorimetry',
  render: iceAnimation,
  playerModule: 'ice-calorimetry-player.mjs',
  playerExport: 'attachIcePlayer',
  validate(p){
    iceParams(p.animation.params);
  },
};
