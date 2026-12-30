import {photoAnimation} from '../physics/photoelectron-filter.mjs';
import {photoParams} from '../physics/photoelectron-filter.mjs';

export default {
  kind: 'photoelectron-filter',
  render: photoAnimation,
  playerModule: 'photoelectron-player.mjs',
  playerExport: 'attachPhotoPlayer',
  validate(p){
    photoParams(p.animation.params);
  },
};
