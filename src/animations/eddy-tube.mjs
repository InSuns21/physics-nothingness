import {eddyTubeAnimation} from '../physics/eddy-tube.mjs';

export default {
  kind: 'eddy-tube',
  render: eddyTubeAnimation,
  playerModule: 'eddy-tube-player.mjs',
  playerExport: 'attachEddyTubePlayer',
};
