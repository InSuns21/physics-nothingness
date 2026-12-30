import {coneAnimation} from '../physics/cone-motion.mjs';

export default {
  kind: 'cone-motion',
  render: coneAnimation,
  playerModule: 'cone-player.mjs',
  playerExport: 'attachConePlayer',
};
