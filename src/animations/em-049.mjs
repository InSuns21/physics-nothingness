import {particleParams,particleAnimation} from '../physics/em-049.mjs';
export default {kind:'em-049',render:particleAnimation,playerModule:'em-049-player.mjs',playerExport:'attachParticlePlayer',validate(p){particleParams(p.animation.params);}};
