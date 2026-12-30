import {waterAnimation} from '../physics/water-wave-fronts.mjs';

export default {
  kind: 'water-wave-fronts',
  render: waterAnimation,
  playerModule: 'water-wave-fronts-player.mjs',
  playerExport: 'attachWaterWavePlayer',
};
