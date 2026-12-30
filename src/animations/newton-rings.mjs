import {ringAnimation} from '../physics/newton-rings.mjs';
import {ringParams} from '../physics/newton-rings.mjs';

export default {
  kind: 'newton-rings',
  render: ringAnimation,
  playerModule: 'newton-rings-player.mjs',
  playerExport: 'attachRingPlayer',
  validate(p){
    ringParams(p.animation.params);
  },
};
