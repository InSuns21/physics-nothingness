import {helixAnimation as frictionHelixAnimation} from '../physics/helical-friction.mjs';

export default {
  kind: 'helical-friction',
  render: frictionHelixAnimation,
  playerModule: 'helical-friction-player.mjs',
  playerExport: 'attachHelixPlayer',
};
