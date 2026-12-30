import {vtAnimation} from '../physics/vt-triangle-cycle.mjs';

export default {
  kind: 'vt-triangle-cycle',
  render: vtAnimation,
  playerModule: 'vt-triangle-cycle-player.mjs',
  playerExport: 'attachVtPlayer',
};
