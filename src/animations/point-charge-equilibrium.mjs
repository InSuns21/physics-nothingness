import {equilibriumAnimation} from '../physics/point-charge-equilibrium.mjs';

export default {
  kind: 'point-charge-equilibrium',
  render: equilibriumAnimation,
  playerModule: 'point-charge-equilibrium-player.mjs',
  playerExport: 'attachEquilibriumPlayer',
};
