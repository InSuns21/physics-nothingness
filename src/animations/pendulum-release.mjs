import {releaseAnimation} from '../physics/pendulum-release.mjs';

export default {
  kind: 'pendulum-release',
  render: releaseAnimation,
  playerModule: 'release-player.mjs',
  playerExport: 'attachReleasePlayer',
};
