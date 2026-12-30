import {bounceAnimation} from '../physics/bounce-timing.mjs';

export default {
  kind: 'bounce-timing',
  render: bounceAnimation,
  playerModule: 'bounce-timing-player.mjs',
  playerExport: 'attachBouncePlayer',
};
