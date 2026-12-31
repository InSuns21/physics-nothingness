import {microscopicAnimation,microscopicParams} from '../physics/microscopic-thermopower.mjs';
export default {kind:'microscopic-thermopower',render:microscopicAnimation,playerModule:'microscopic-thermopower-player.mjs',playerExport:'attachMicroscopicPlayer',validate(p){microscopicParams(p.animation.params);}};
