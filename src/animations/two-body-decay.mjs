import {twoBodyDecayAnimation} from '../physics/two-body-decay.mjs';

export default {
  kind: 'two-body-decay',
  render: twoBodyDecayAnimation,
  playerModule: 'two-body-decay-player.mjs',
  playerExport: 'attachTwoBodyDecayPlayer',
};
