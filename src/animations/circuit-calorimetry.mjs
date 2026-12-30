import {calorimetryAnimation} from '../physics/circuit-calorimetry.mjs';
import {calorimetryParams} from '../physics/circuit-calorimetry.mjs';

export default {
  kind: 'circuit-calorimetry',
  render: calorimetryAnimation,
  playerModule: 'circuit-calorimetry-player.mjs',
  playerExport: 'attachCalorimetryPlayer',
  validate(p){
    calorimetryParams(p.animation.params);
  },
};
