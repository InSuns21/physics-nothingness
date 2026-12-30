import {dualAnimation} from '../physics/dual-source-pressure.mjs';

export default {
  kind: 'dual-source-pressure',
  render: dualAnimation,
  playerModule: 'dual-source-pressure-player.mjs',
  playerExport: 'attachDualPlayer',
};
