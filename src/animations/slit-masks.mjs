import {maskAnimation} from '../physics/slit-masks.mjs';
import {maskParams} from '../physics/slit-masks.mjs';

export default {
  kind: 'slit-masks',
  render: maskAnimation,
  playerModule: 'slit-masks-player.mjs',
  playerExport: 'attachMaskPlayer',
  validate(p){
    maskParams(p.animation.params);
  },
};
