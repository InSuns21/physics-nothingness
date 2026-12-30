import {mixtureAnimation} from '../physics/gas-mixture.mjs';

export default {
  kind: 'gas-mixture',
  render: mixtureAnimation,
  playerModule: 'gas-mixture-player.mjs',
  playerExport: 'attachMixturePlayer',
};
