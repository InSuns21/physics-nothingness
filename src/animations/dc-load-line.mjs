import {loadAnimation} from '../physics/dc-load-line.mjs';

export default {
  kind: 'dc-load-line',
  render: loadAnimation,
  playerModule: 'dc-load-line-player.mjs',
  playerExport: 'attachLoadPlayer',
};
