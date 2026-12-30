import {hallAnimation} from '../physics/hall-plate.mjs';
import {hallParams} from '../physics/hall-plate.mjs';

export default {
  kind: 'hall-plate',
  render: hallAnimation,
  playerModule: 'hall-plate-player.mjs',
  playerExport: 'attachHallPlayer',
  validate(p){
    hallParams(p.animation.params);
  },
};
