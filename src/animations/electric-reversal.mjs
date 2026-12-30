import {reversalAnimation} from '../physics/electric-reversal.mjs';
import {reversalParams} from '../physics/electric-reversal.mjs';

export default {
  kind: 'electric-reversal',
  render: reversalAnimation,
  playerModule: 'reversal-player.mjs',
  playerExport: 'attachReversalPlayer',
  validate(p){
    reversalParams(p.animation.params);
  },
};
