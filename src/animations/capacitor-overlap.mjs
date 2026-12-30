import {overlapAnimation} from '../physics/capacitor-overlap.mjs';
import {overlapParams} from '../physics/capacitor-overlap.mjs';

export default {
  kind: 'capacitor-overlap',
  render: overlapAnimation,
  playerModule: 'overlap-player.mjs',
  playerExport: 'attachOverlapPlayer',
  validate(p){
    overlapParams(p.animation.params);
  },
};
