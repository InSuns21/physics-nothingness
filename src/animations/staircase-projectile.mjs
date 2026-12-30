import {staircaseAnimation} from '../physics/staircase-projectile.mjs';

export default {
  kind: 'staircase-projectile',
  render: staircaseAnimation,
  playerModule: 'staircase-projectile-player.mjs',
  playerExport: 'attachStaircasePlayer',
};
