import {diskAnimation} from '../physics/disk-balance.mjs';
import {diskParams} from '../physics/disk-balance.mjs';

export default {
  kind: 'disk-balance',
  render: diskAnimation,
  playerModule: 'disk-player.mjs',
  playerExport: 'attachDiskPlayer',
  validate(p){
    diskParams(p.animation.params);
  },
};
