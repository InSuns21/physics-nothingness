import {dragAnimation,dragParams} from '../physics/central-drag-comparison.mjs';
export default {kind:'central-drag-comparison',render:dragAnimation,playerModule:'central-drag-comparison-player.mjs',playerExport:'attachCentralDragComparison',validate(p){dragParams(p.animation.params);}};
