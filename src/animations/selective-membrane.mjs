import {membraneAnimation} from '../physics/selective-membrane.mjs';

export default {
  kind: 'selective-membrane',
  render: membraneAnimation,
  playerModule: 'selective-membrane-player.mjs',
  playerExport: 'attachMembranePlayer',
};
