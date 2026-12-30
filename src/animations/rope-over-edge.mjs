import {ropeAnimation} from '../physics/rope-over-edge.mjs';

export default {
  kind: 'rope-over-edge',
  render: ropeAnimation,
  playerModule: 'rope-over-edge-player.mjs',
  playerExport: 'attachRopePlayer',
};
