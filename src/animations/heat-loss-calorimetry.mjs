import {lossAnimation} from '../physics/heat-loss-calorimetry.mjs';
import {lossParams} from '../physics/heat-loss-calorimetry.mjs';

export default {
  kind: 'heat-loss-calorimetry',
  render: lossAnimation,
  playerModule: 'heat-loss-calorimetry-player.mjs',
  playerExport: 'attachLossPlayer',
  validate(p){
    lossParams(p.animation.params);
  },
};
