import {launchAnimation,launchParams} from '../physics/spring-ramp-launch.mjs';
export default {kind:'spring-ramp-launch',render:launchAnimation,playerModule:'spring-ramp-launch-player.mjs',playerExport:'attachSpringRampLaunch',validate(p){launchParams(p.animation.params);}};
