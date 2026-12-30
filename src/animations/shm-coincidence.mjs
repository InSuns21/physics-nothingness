import {coincidenceAnimation} from '../physics/shm-coincidence.mjs';
import {coincidenceParams} from '../physics/shm-coincidence.mjs';

export default {
  kind: 'shm-coincidence',
  render: coincidenceAnimation,
  playerModule: 'shm-coincidence-player.mjs',
  playerExport: 'attachCoincidencePlayer',
  validate(p){
    coincidenceParams(p.animation.params);
  },
};
