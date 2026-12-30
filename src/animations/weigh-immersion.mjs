import {weighAnimation} from '../physics/weigh-immersion.mjs';
import {weighParams} from '../physics/weigh-immersion.mjs';

export default {
  kind: 'weigh-immersion',
  render: weighAnimation,
  playerModule: 'weigh-immersion-player.mjs',
  playerExport: 'attachWeighPlayer',
  validate(p){
    weighParams(p.animation.params);
  },
};
