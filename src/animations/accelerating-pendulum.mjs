import {accelPendAnimation} from '../physics/accelerating-pendulum.mjs';
import {accelPendParams} from '../physics/accelerating-pendulum.mjs';

export default {
  kind: 'accelerating-pendulum',
  render: accelPendAnimation,
  playerModule: 'accelerating-pendulum-player.mjs',
  playerExport: 'attachAccelPendPlayer',
  validate(p){
    accelPendParams(p.animation.params);
  },
};
