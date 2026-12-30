import {cartAnimation} from '../physics/immersed-cart.mjs';
import {cartParams} from '../physics/immersed-cart.mjs';

export default {
  kind: 'immersed-cart',
  render: cartAnimation,
  playerModule: 'immersed-cart-player.mjs',
  playerExport: 'attachCartPlayer',
  validate(p){
    cartParams(p.animation.params);
  },
};
