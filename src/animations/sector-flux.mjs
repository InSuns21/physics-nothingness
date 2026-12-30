import {sectorAnimation} from '../physics/sector-flux.mjs';

export default {
  kind: 'sector-flux',
  render: sectorAnimation,
  playerModule: 'sector-flux-player.mjs',
  playerExport: 'attachSectorPlayer',
};
