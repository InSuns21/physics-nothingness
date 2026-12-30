import {pipeAnimation} from '../physics/doppler-pipe.mjs';

export default {
  kind: 'doppler-pipe',
  render: pipeAnimation,
  playerModule: 'doppler-pipe-player.mjs',
  playerExport: 'attachPipePlayer',
};
