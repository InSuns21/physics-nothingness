import {balanceAnimation} from '../physics/balance-calibration.mjs';

export default {
  kind: 'balance-calibration',
  render: balanceAnimation,
  playerModule: 'balance-player.mjs',
  playerExport: 'attachBalancePlayer',
};
