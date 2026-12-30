import {rodAnimation} from '../physics/em-008.mjs';
import {rodParams} from '../physics/em-008.mjs';

export default {
  kind: 'two-rod-induction',
  render: rodAnimation,
  playerModule: 'em-008-player.mjs',
  playerExport: 'attachRodPlayer',
  validate(p){
    rodParams(p.animation.params);
  },
};
