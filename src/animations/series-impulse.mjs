import {seriesAnimation} from '../physics/series-impulse.mjs';

export default {
  kind: 'series-impulse',
  render: seriesAnimation,
  playerModule: 'series-impulse-player.mjs',
  playerExport: 'attachSeriesPlayer',
};
