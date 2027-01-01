import {gammaAnimation,gammaParams} from '../physics/gamma-resonance-cart.mjs';
export default {kind:'gamma-resonance-cart',render:gammaAnimation,validate:p=>gammaParams(p.animation.params),playerModule:'gamma-resonance-cart-player.mjs',playerExport:'attachGammaPlayer'};
