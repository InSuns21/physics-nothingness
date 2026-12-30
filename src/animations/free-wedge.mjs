import {freeWedgeAnimation} from '../physics/free-wedge.mjs';

export default {
  kind: 'free-wedge',
  render: freeWedgeAnimation,
  playerModule: 'free-wedge-player.mjs',
  playerExport: 'attachFreeWedgePlayer',
};
