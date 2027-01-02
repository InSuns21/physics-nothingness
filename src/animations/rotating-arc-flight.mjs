import {flightAnimation,flightParams} from '../physics/rotating-arc-flight.mjs';
export default {kind:'rotating-arc-flight',render:flightAnimation,playerModule:'rotating-arc-flight-player.mjs',playerExport:'attachFlightPlayer',validate(p){flightParams(p.animation.params);}};
