import {powerAnimation} from '../physics/load-power.mjs';

export default {
  kind: 'load-power',
  render: powerAnimation,
  playerModule: 'load-power-player.mjs',
  playerExport: 'attachPowerPlayer',
};
