import {phaseAnimation} from '../physics/phase-sensor-wave.mjs';
import {phaseParams} from '../physics/phase-sensor-wave.mjs';

export default {
  kind: 'phase-sensor-wave',
  render: phaseAnimation,
  playerModule: 'phase-sensor-wave-player.mjs',
  playerExport: 'attachPhasePlayer',
  validate(p){
    phaseParams(p.animation.params);
  },
};
