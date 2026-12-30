import {fluxMeasurementAnimation} from '../physics/concentric-flux.mjs';
import {fluxMeasurementState} from '../physics/concentric-flux.mjs';

export default {
  kind: 'concentric-flux',
  render: fluxMeasurementAnimation,
  playerModule: 'concentric-flux-player.mjs',
  playerExport: 'attachFluxMeasurementPlayer',
  validate(p){
    fluxMeasurementState(p.animation.params,0);
  },
};
