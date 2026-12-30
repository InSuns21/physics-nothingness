import {inclineAnimation as projectileInclineAnimation} from '../physics/inclined-projectile.mjs';

export default {
  kind: 'inclined-projectile',
  render: projectileInclineAnimation,
  playerModule: 'inclined-projectile-player.mjs',
  playerExport: 'attachInclinePlayer',
};
