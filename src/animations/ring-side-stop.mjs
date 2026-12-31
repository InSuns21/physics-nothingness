import {ringAnimation,ringParams} from '../physics/ring-side-stop.mjs';
export default {kind:'ring-side-stop',render:ringAnimation,playerModule:'ring-side-stop-player.mjs',playerExport:'attachRingSideStop',validate(p){ringParams(p.animation.params);}};
