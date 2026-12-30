import {tunnelAnimation} from '../physics/gravity-tunnel.mjs';

export default {
  kind: 'gravity-tunnel',
  render: tunnelAnimation,
  playerModule: 'gravity-tunnel-player.mjs',
  playerExport: 'attachTunnelPlayer',
};
