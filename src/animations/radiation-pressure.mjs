import {pressureAnimation} from '../physics/radiation-pressure.mjs';
import {pressureParams} from '../physics/radiation-pressure.mjs';

export default {
  kind: 'radiation-pressure',
  render: pressureAnimation,
  playerModule: 'pressure-player.mjs',
  playerExport: 'attachPressurePlayer',
  validate(p){
    pressureParams(p.animation.params);
  },
};
