import {rlcAnimation} from '../physics/rlc-half-power.mjs';

export default {
  kind: 'rlc-half-power',
  render: rlcAnimation,
  playerModule: 'rlc-player.mjs',
  playerExport: 'attachRlcPlayer',
};
