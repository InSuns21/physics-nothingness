import {twoBallAnimation} from '../physics/two-ball-rebound.mjs';

export default {
  kind: 'two-ball-rebound',
  render: twoBallAnimation,
  playerModule: 'two-ball-rebound-player.mjs',
  playerExport: 'attachTwoBallPlayer',
};
