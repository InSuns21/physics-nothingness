import {waterCartAnimation} from '../physics/water-cart.mjs';

export default {
  kind: 'water-cart',
  render: waterCartAnimation,
  playerModule: 'water-cart-player.mjs',
  playerExport: 'attachWaterCartPlayer',
};
