import {trackAnimation,trackParams} from '../physics/five-section-track.mjs';
export default {kind:'five-section-track',render:trackAnimation,playerModule:'five-section-track-player.mjs',playerExport:'attachFiveSectionTrack',validate(p){trackParams(p.animation.params);}};
