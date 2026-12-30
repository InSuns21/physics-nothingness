import {plateAnimation} from '../physics/plate-release.mjs';

export default {
  kind: 'plate-release',
  render: plateAnimation,
  playerModule: 'plate-release-player.mjs',
  playerExport: 'attachPlatePlayer',
};
