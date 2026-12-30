import {circularAnimation} from '../physics/circular-flux.mjs';
import {circularParams} from '../physics/circular-flux.mjs';

export default {
  kind: 'circular-flux',
  render: circularAnimation,
  playerModule: 'circular-flux-player.mjs',
  playerExport: 'attachCircularPlayer',
  validate(p){
    circularParams(p.animation.params);
  },
};
