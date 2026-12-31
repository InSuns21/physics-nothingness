import {cartAnimation,cartParams} from '../physics/accelerating-cart-hill.mjs';
export default {kind:'accelerating-cart-hill',render:cartAnimation,playerModule:'accelerating-cart-hill-player.mjs',playerExport:'attachCartHillPlayer',validate(p){cartParams(p.animation.params);}};
