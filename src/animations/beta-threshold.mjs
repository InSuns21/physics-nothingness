import {betaThresholdAnimation} from '../physics/beta-threshold.mjs';

export default {
  kind: 'beta-threshold',
  render: betaThresholdAnimation,
  playerModule: 'beta-threshold-player.mjs',
  playerExport: 'attachBetaThresholdPlayer',
};
