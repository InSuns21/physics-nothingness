import {pipeAnimation as closedPipeAnimation} from '../physics/closed-pipe-modes.mjs';

export default {
  kind: 'closed-pipe-modes',
  render: closedPipeAnimation,
  playerModule: 'closed-pipe-modes-player.mjs',
  playerExport: 'attachPipePlayer',
};
