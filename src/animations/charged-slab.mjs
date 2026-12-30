import {slabAnimation} from '../physics/charged-slab.mjs';
import {slabParams} from '../physics/charged-slab.mjs';

export default {
  kind: 'charged-slab',
  render: slabAnimation,
  playerModule: 'charged-slab-player.mjs',
  playerExport: 'attachSlabPlayer',
  validate(p){
    slabParams(p.animation.params);
  },
};
