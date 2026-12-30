import {comparisonAnimation} from '../physics/heat-capacity-comparison.mjs';

export default {
  kind: 'heat-capacity-comparison',
  render: comparisonAnimation,
  playerModule: 'heat-capacity-comparison-player.mjs',
  playerExport: 'attachComparisonPlayer',
};
