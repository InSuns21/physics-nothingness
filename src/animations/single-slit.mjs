import {slitAnimation} from '../physics/single-slit.mjs';

export default {
  kind: 'single-slit',
  render: slitAnimation,
  playerModule: 'single-slit-player.mjs',
  playerExport: 'attachSlitPlayer',
};
