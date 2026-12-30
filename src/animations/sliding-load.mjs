import {slidingAnimation} from '../physics/sliding-load.mjs';
import {slidingParams} from '../physics/sliding-load.mjs';

export default {
  kind: 'sliding-load',
  render: slidingAnimation,
  playerModule: 'sliding-player.mjs',
  playerExport: 'attachSlidingPlayer',
  validate(p){
    slidingParams(p.animation.params);
  },
};
