import {bufferAnimation,bufferParams} from '../physics/three-impact-buffers.mjs';
export default {kind:'three-impact-buffers',render:bufferAnimation,playerModule:'three-impact-buffers-player.mjs',playerExport:'attachBufferPlayer',validate(p){bufferParams(p.animation.params);}};
