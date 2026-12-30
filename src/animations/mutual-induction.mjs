import {mutualAnimation} from '../physics/mutual-induction.mjs';
import {mutualParams} from '../physics/mutual-induction.mjs';

export default {
  kind: 'mutual-induction',
  render: mutualAnimation,
  playerModule: 'mutual-induction-player.mjs',
  playerExport: 'attachMutualPlayer',
  validate(p){
    mutualParams(p.animation.params);
  },
};
