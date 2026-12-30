import {helixAnimation} from '../physics/helical-particle.mjs';

export default {
  kind: 'helical-particle',
  render: helixAnimation,
  playerModule: 'helical-particle-player.mjs',
  playerExport: 'attachHelixPlayer',
};
