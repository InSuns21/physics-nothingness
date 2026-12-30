import {vesselAnimation} from '../physics/inverted-vessel.mjs';

export default {
  kind: 'inverted-vessel',
  render: vesselAnimation,
  playerModule: 'inverted-vessel-player.mjs',
  playerExport: 'attachVesselPlayer',
};
