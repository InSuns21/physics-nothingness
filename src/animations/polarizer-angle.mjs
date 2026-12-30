import {polarizerAnimation} from '../physics/polarizer-angle.mjs';

export default {
  kind: 'polarizer-angle',
  render: polarizerAnimation,
  playerModule: 'polarizer-player.mjs',
  playerExport: 'attachPolarizerPlayer',
};
