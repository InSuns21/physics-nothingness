import {lcAnimation} from '../physics/lc-partition.mjs';
import {lcParams} from '../physics/lc-partition.mjs';

export default {
  kind: 'lc-partition',
  render: lcAnimation,
  playerModule: 'lc-partition-player.mjs',
  playerExport: 'attachLcPlayer',
  validate(p){
    lcParams(p.animation.params);
  },
};
