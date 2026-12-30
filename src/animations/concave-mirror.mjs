import {concaveAnimation} from '../physics/concave-mirror.mjs';

export default {
  kind: 'concave-mirror',
  render: concaveAnimation,
  playerModule: 'concave-mirror-player.mjs',
  playerExport: 'attachConcavePlayer',
};
