import {pulseAnimation} from '../physics/accelerating-pulse-source.mjs';
import {pulseParams} from '../physics/accelerating-pulse-source.mjs';

export default {
  kind: 'accelerating-pulse-source',
  render: pulseAnimation,
  playerModule: 'accelerating-pulse-source-player.mjs',
  playerExport: 'attachPulsePlayer',
  validate(p){
    pulseParams(p.animation.params);
  },
};
