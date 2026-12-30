import {coilTransitAnimation} from '../physics/coil-transit.mjs';

export default {
  kind: 'coil-transit',
  render: coilTransitAnimation,
  playerModule: 'coil-transit-player.mjs',
  playerExport: 'attachCoilTransitPlayer',
};
