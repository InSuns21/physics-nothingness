import {connectedAnimation} from '../physics/connected-vessels.mjs';

export default {
  kind: 'connected-vessels',
  render: connectedAnimation,
  playerModule: 'connected-vessels-player.mjs',
  playerExport: 'attachConnectedPlayer',
};
