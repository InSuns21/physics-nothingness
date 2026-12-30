import {cyclotronAnimation} from '../physics/cyclotron-count.mjs';

export default {
  kind: 'cyclotron-count',
  render: cyclotronAnimation,
  playerModule: 'cyclotron-count-player.mjs',
  playerExport: 'attachCyclotronPlayer',
};
