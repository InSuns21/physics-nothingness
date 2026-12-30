import {circularWaveAnimation} from '../physics/circular-wave-interference.mjs';
import {circularParams as circularWaveParams} from '../physics/circular-wave-interference.mjs';

export default {
  kind: 'circular-wave-interference',
  render: circularWaveAnimation,
  playerModule: 'circular-wave-interference-player.mjs',
  playerExport: 'attachCircularWavePlayer',
  validate(p){
    circularWaveParams(p.animation.params);
  },
};
