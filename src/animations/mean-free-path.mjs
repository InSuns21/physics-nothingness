import {meanFreeAnimation} from '../physics/mean-free-path.mjs';

export default {
  kind: 'mean-free-path',
  render: meanFreeAnimation,
  playerModule: 'mean-free-path-player.mjs',
  playerExport: 'attachMeanFreePlayer',
};
