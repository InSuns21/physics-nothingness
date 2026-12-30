import {cycleAnimation} from '../physics/rectangular-cycle.mjs';

export default {
  kind: 'rectangular-cycle',
  render: cycleAnimation,
  playerModule: 'rectangular-cycle-player.mjs',
  playerExport: 'attachCyclePlayer',
};
