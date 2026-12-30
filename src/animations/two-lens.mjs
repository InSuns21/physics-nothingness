import {twoLensAnimation} from '../physics/two-lens.mjs';

export default {
  kind: 'two-lens',
  render: twoLensAnimation,
  playerModule: 'two-lens-player.mjs',
  playerExport: 'attachTwoLensPlayer',
};
