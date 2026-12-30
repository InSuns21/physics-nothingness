import {cellAnimation} from '../physics/cell-array.mjs';

export default {
  kind: 'cell-array',
  render: cellAnimation,
  playerModule: 'cell-array-player.mjs',
  playerExport: 'attachCellPlayer',
};
