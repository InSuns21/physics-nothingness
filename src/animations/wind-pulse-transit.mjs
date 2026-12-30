import {windAnimation} from '../physics/wind-pulse-transit.mjs';
import {windParams} from '../physics/wind-pulse-transit.mjs';

export default {
  kind: 'wind-pulse-transit',
  render: windAnimation,
  playerModule: 'wind-pulse-transit-player.mjs',
  playerExport: 'attachWindPulsePlayer',
  validate(p){
    windParams(p.animation.params);
  },
};
