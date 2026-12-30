import {crossedAnimation} from '../physics/crossed-plane-waves.mjs';

export default {
  kind: 'crossed-plane-waves',
  render: crossedAnimation,
  playerModule: 'crossed-plane-waves-player.mjs',
  playerExport: 'attachCrossedPlayer',
};
