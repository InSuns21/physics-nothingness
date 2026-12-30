import {packetAnimation} from '../physics/string-packets.mjs';

export default {
  kind: 'string-packets',
  render: packetAnimation,
  playerModule: 'string-packets-player.mjs',
  playerExport: 'attachPacketPlayer',
};
