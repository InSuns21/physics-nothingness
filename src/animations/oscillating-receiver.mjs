import {receiverAnimation} from '../physics/oscillating-receiver.mjs';

export default {
  kind: 'oscillating-receiver',
  render: receiverAnimation,
  playerModule: 'oscillating-receiver-player.mjs',
  playerExport: 'attachReceiverPlayer',
};
