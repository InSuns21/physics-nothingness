import {radialAnimation} from '../physics/radial-pull.mjs';
import {radialParams} from '../physics/radial-pull.mjs';

export default {
  kind: 'radial-pull',
  render: radialAnimation,
  playerModule: 'radial-pull-player.mjs',
  playerExport: 'attachRadialPlayer',
  validate(p){
    radialParams(p.animation.params);
  },
};
