import {rectifierAnimation} from '../physics/rectifier-wave.mjs';
import {rectifierParams} from '../physics/rectifier-wave.mjs';

export default {
  kind: 'rectifier-wave',
  render: rectifierAnimation,
  playerModule: 'rectifier-player.mjs',
  playerExport: 'attachRectifierPlayer',
  validate(p){
    rectifierParams(p.animation.params);
  },
};
