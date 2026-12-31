import {springMeterAnimation,springMeterParams} from '../physics/spring-meter.mjs';
export default {kind:'spring-meter',render:springMeterAnimation,playerModule:'spring-meter-player.mjs',playerExport:'attachSpringMeterPlayer',validate(p){springMeterParams(p.animation.params);}};
