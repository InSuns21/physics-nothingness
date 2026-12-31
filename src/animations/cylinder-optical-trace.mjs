import {traceAnimation,traceParams} from '../physics/cylinder-optical-trace.mjs';
export default {kind:'cylinder-optical-trace',render:traceAnimation,playerModule:'cylinder-optical-trace-player.mjs',playerExport:'attachCylinderTracePlayer',validate(p){traceParams(p.animation.params);}};
