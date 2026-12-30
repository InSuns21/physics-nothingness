import {decayAnimation} from '../physics/mixed-decay.mjs';

export default {
  kind: 'mixed-decay',
  render: decayAnimation,
  playerModule: 'mixed-decay-player.mjs',
  playerExport: 'attachDecayPlayer',
};
