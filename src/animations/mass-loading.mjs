import {loadingAnimation} from '../physics/mass-loading.mjs';
import {loadingParams} from '../physics/mass-loading.mjs';

export default {
  kind: 'mass-loading',
  render: loadingAnimation,
  playerModule: 'mass-loading-player.mjs',
  playerExport: 'attachLoadingPlayer',
  validate(p){
    loadingParams(p.animation.params);
  },
};
